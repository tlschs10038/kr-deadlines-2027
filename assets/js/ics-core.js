(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.KRDeadlinesIcs = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var encoder = new TextEncoder();

  function byteLength(value) {
    return encoder.encode(value).length;
  }

  function escapeText(value) {
    return String(value == null ? '' : value)
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\r\n|\r|\n/g, '\\n');
  }

  // RFC 5545 §3.1: content lines SHOULD be folded to no more than 75 octets.
  // Continuation lines begin with one space; never split a UTF-8 code point.
  function foldLine(line) {
    var text = String(line == null ? '' : line);
    if (byteLength(text) <= 75) return text;
    var lines = [];
    var current = '';
    var currentBytes = 0;
    for (var _i = 0, _Array$from = Array.from(text); _i < _Array$from.length; _i++) {
      var ch = _Array$from[_i];
      var b = byteLength(ch);
      if (currentBytes + b > 75) {
        lines.push(current);
        current = ' ' + ch;
        currentBytes = 1 + b;
      } else {
        current += ch;
        currentBytes += b;
      }
    }
    if (current) lines.push(current);
    return lines.join('\r\n');
  }

  function toIcsDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
    if (!m) throw new Error('Invalid ISO date: ' + iso);
    return m[1] + m[2] + m[3];
  }

  function addDaysIso(iso, days) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    if (!m) throw new Error('Invalid ISO date: ' + iso);
    var d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + days));
    return d.toISOString().slice(0, 10);
  }

  function eventDescription(ev, options) {
    var lines = [];
    lines.push('분류: ' + ev.category);
    lines.push('대상: ' + ev.target);
    if (ev.dateStart !== ev.dateEnd) {
      lines.push('접수·신고 기간: ' + ev.dateStart + ' ~ ' + ev.dateEnd + ' (마감일 ' + ev.dateEnd + ')');
    }
    lines.push('할 일: ' + ev.action);
    lines.push('검증 상태: ' + ev.status);
    if (ev.note) lines.push('비고: ' + ev.note);
    (ev.sources || []).forEach(function (s) {
      lines.push('공식 출처: ' + s.label + ' — ' + s.url);
    });
    lines.push('안내: ' + (options.disclaimer || '참고용이며 최종 기한은 공식 기관 공고 기준입니다.'));
    lines.push('전체 일정: ' + (options.canonical || 'https://tlschs10038.github.io/kr-deadlines-2027/'));
    return lines.join('\n');
  }

  function buildEvent(ev, options) {
    var opt = options || {};
    var dtStart = toIcsDate(ev.dateStart);
    var dtEndExclusive = toIcsDate(addDaysIso(ev.dateEnd, 1));
    var dtStamp = opt.dtstamp || '20261221T120000Z';
    var status = ev.status === '공식 확정' ? 'CONFIRMED' : 'TENTATIVE';
    var lines = [
      'BEGIN:VEVENT',
      'UID:' + ev.id + '.kr-deadlines-2027@tlschs10038.github.io',
      'DTSTAMP:' + dtStamp,
      'DTSTART;VALUE=DATE:' + dtStart,
      'DTEND;VALUE=DATE:' + dtEndExclusive,
      'SUMMARY:[' + ev.category + '] ' + ev.title,
      'DESCRIPTION:' + escapeText(eventDescription(ev, opt)),
      'CATEGORIES:' + escapeText(ev.category),
      'TRANSP:TRANSPARENT',
      'STATUS:' + status,
      'URL:' + (ev.sources && ev.sources[0] ? ev.sources[0].url : opt.canonical || 'https://tlschs10038.github.io/kr-deadlines-2027/')
    ];
    if (ev.category !== '공휴일') {
      lines.push('BEGIN:VALARM');
      lines.push('ACTION:DISPLAY');
      lines.push('DESCRIPTION:' + escapeText('내일 마감: ' + ev.title));
      // Single-day events end on the deadline day: -P1D from DTSTART = the day before.
      // Multi-day windows (e.g. 5/1~5/31) start days before the deadline, so anchor the
      // reminder to DTEND instead: DTEND is the exclusive next day, so -P2D = deadline day - 1.
      lines.push(ev.dateStart === ev.dateEnd ? 'TRIGGER:-P1D' : 'TRIGGER;RELATED=END:-P2D');
      lines.push('END:VALARM');
    }
    lines.push('END:VEVENT');
    return lines.map(foldLine).join('\r\n');
  }

  function buildCalendar(events, options) {
    var opt = options || {};
    var name = opt.calendarName || '대한민국 2027 세무·4대보험·지방세 마감 캘린더';
    var desc = opt.calendarDescription || '2027년 연말정산·종합소득세·부가세·지방세·4대보험·공휴일 마감 일정. 참고용이며 최종 기한은 공식 기관 공고를 확인하세요.';
    var lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//tlschs10038//KR Deadlines 2027//KO',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:' + escapeText(name),
      'X-WR-CALDESC:' + escapeText(desc),
      'X-WR-TIMEZONE:Asia/Seoul',
      'REFRESH-INTERVAL;VALUE=DURATION:P1W',
      'X-PUBLISHED-TTL:P1W'
    ];
    var out = lines.map(foldLine);
    events.forEach(function (ev) {
      out.push(buildEvent(ev, opt));
    });
    out.push('END:VCALENDAR');
    return out.join('\r\n') + '\r\n';
  }

  function unfoldLines(text) {
    var normalized = text.replace(/\r\n/g, '\n');
    var physical = normalized.split('\n');
    if (physical.length && physical[physical.length - 1] === '') physical.pop();
    var logical = [];
    physical.forEach(function (line) {
      if ((line.charAt(0) === ' ' || line.charAt(0) === '\t') && logical.length) {
        logical[logical.length - 1] += line.slice(1);
      } else {
        logical.push(line);
      }
    });
    return logical;
  }

  function validateCalendar(text) {
    var errors = [];
    if (typeof text !== 'string') return { ok: false, errors: ['ICS text is not a string'], stats: {} };
    if (!text.endsWith('\r\n')) errors.push('Calendar must end with CRLF');
    // Physical lines must use CRLF only.
    var withoutCrlf = text.replace(/\r\n/g, '');
    if (/[\r\n]/.test(withoutCrlf)) errors.push('Calendar contains bare LF or CR');

    var physicalLines = text.split('\r\n');
    if (physicalLines.length && physicalLines[physicalLines.length - 1] === '') physicalLines.pop();
    physicalLines.forEach(function (line, idx) {
      if (byteLength(line) > 75) errors.push('Line ' + (idx + 1) + ' exceeds 75 octets: ' + byteLength(line));
    });

    var lines = unfoldLines(text);
    if (lines[0] !== 'BEGIN:VCALENDAR') errors.push('First line is not BEGIN:VCALENDAR');
    if (lines[lines.length - 1] !== 'END:VCALENDAR') errors.push('Last line is not END:VCALENDAR');
    if (lines.indexOf('VERSION:2.0') === -1) errors.push('Missing VERSION:2.0');
    if (!lines.some(function (l) { return l.indexOf('PRODID:') === 0; })) errors.push('Missing PRODID');

    var events = [];
    var current = null;
    var alarmDepth = 0;
    var currentAlarm = null;
    var openCalendar = 0;
    function checkAlarm(alarm, uid) {
      if (!alarm.ACTION) errors.push('VALARM missing ACTION' + (uid ? ' in ' + uid : ''));
      else if (['DISPLAY', 'AUDIO', 'EMAIL'].indexOf(alarm.ACTION) === -1) errors.push('Invalid VALARM ACTION: ' + alarm.ACTION);
      if (alarm.ACTION === 'DISPLAY' && !String(alarm.DESCRIPTION || '').trim()) errors.push('DISPLAY VALARM missing DESCRIPTION');
      if (!alarm.TRIGGER) errors.push('VALARM missing TRIGGER' + (uid ? ' in ' + uid : ''));
      else if (!/^-?P(\d+[WDT])+(\d+H)?(\d+M)?(\d+S)?$/.test(alarm.TRIGGER) && !/^\d{8}T\d{6}Z$/.test(alarm.TRIGGER)) {
        errors.push('Invalid VALARM TRIGGER: ' + alarm.TRIGGER);
      }
      if (alarm.TRIGGER_RELATED !== undefined && ['START', 'END'].indexOf(alarm.TRIGGER_RELATED) === -1) {
        errors.push('Invalid VALARM TRIGGER RELATED: ' + alarm.TRIGGER_RELATED);
      }
      if (alarm.TRIGGER_RELATED === 'END' && !/^-?P/.test(alarm.TRIGGER || '')) {
        errors.push('RELATED=END is only valid with a DURATION TRIGGER');
      }
    }
    lines.forEach(function (line, idx) {
      if (line === 'BEGIN:VCALENDAR') openCalendar++;
      if (line === 'END:VCALENDAR') openCalendar--;
      if (line === 'BEGIN:VEVENT') {
        if (current) errors.push('Nested VEVENT at line ' + (idx + 1));
        current = {};
      } else if (line === 'END:VEVENT') {
        if (!current) errors.push('END:VEVENT without BEGIN at line ' + (idx + 1));
        else events.push(current);
        current = null;
      } else if (current) {
        if (line === 'BEGIN:VALARM') { alarmDepth++; current._alarms = (current._alarms || 0) + 1; currentAlarm = {}; }
        else if (line === 'END:VALARM') {
          alarmDepth--;
          if (currentAlarm) checkAlarm(currentAlarm, current.UID);
          currentAlarm = null;
        }
        else if (line.indexOf('BEGIN:') === 0 || line.indexOf('END:') === 0) {
          errors.push('Unexpected component line inside VEVENT: ' + line);
        } else {
          var colon = line.indexOf(':');
          if (colon === -1) errors.push('Malformed content line at unfolded line ' + (idx + 1) + ': ' + line);
          else {
            var head = line.slice(0, colon);
            var key = head.split(';')[0];
            var value = line.slice(colon + 1);
            if (currentAlarm) {
              if (key === 'TRIGGER') {
                var rel = /(?:^|;)RELATED=([^;]+)/i.exec(head);
                if (rel) currentAlarm.TRIGGER_RELATED = rel[1].toUpperCase();
              }
              if (!(key in currentAlarm)) currentAlarm[key] = value;
            } else if (!(key in current)) current[key] = value;
          }
        }
      }
    });
    if (openCalendar !== 0) errors.push('Unbalanced VCALENDAR blocks');
    if (alarmDepth !== 0) errors.push('Unbalanced VALARM blocks');

    var uids = {};
    var alarmCount = 0;
    events.forEach(function (ev, idx) {
      ['UID', 'DTSTAMP', 'DTSTART', 'DTEND', 'SUMMARY', 'DESCRIPTION', 'CATEGORIES', 'URL', 'STATUS'].forEach(function (k) {
        if (!(k in ev) || !String(ev[k]).trim()) errors.push('VEVENT #' + (idx + 1) + ' missing ' + k);
      });
      if (ev.UID) {
        if (uids[ev.UID]) errors.push('Duplicate UID: ' + ev.UID);
        uids[ev.UID] = true;
      }
      if (ev.DTSTAMP && !/^\d{8}T\d{6}Z$/.test(ev.DTSTAMP)) errors.push('Invalid DTSTAMP: ' + ev.DTSTAMP);
      if (ev.DTSTART && !/^\d{8}$/.test(ev.DTSTART)) errors.push('DTSTART must be DATE value: ' + ev.DTSTART);
      if (ev.DTEND && !/^\d{8}$/.test(ev.DTEND)) errors.push('DTEND must be DATE value: ' + ev.DTEND);
      if (ev.DTSTART && ev.DTEND && ev.DTEND <= ev.DTSTART) errors.push('DTEND must be after DTSTART for ' + ev.UID);
      if (ev.STATUS && ['TENTATIVE', 'CONFIRMED', 'CANCELLED'].indexOf(ev.STATUS) === -1) errors.push('Invalid STATUS: ' + ev.STATUS);
      alarmCount += ev._alarms || 0;
    });

    return {
      ok: errors.length === 0,
      errors: errors,
      stats: { events: events.length, alarms: alarmCount, physicalLines: physicalLines.length, logicalLines: lines.length }
    };
  }

  function parseCalendar(text) {
    var lines = unfoldLines(text);
    var events = [];
    var current = null;
    var inAlarm = false;
    var alarm = null;
    lines.forEach(function (line) {
      if (line === 'BEGIN:VEVENT') { current = {}; }
      else if (line === 'END:VEVENT') { if (current) events.push(current); current = null; }
      else if (line === 'BEGIN:VALARM') { inAlarm = true; alarm = {}; }
      else if (line === 'END:VALARM') { if (current) { current._alarms = current._alarms || []; current._alarms.push(alarm); } inAlarm = false; alarm = null; }
      else if (line === 'BEGIN:VCALENDAR' || line === 'END:VCALENDAR') { /* ignore */ }
      else if (line.indexOf('BEGIN:') === 0 || line.indexOf('END:') === 0) { /* ignore nested */ }
      else if (line.indexOf(':') !== -1) {
        var colon = line.indexOf(':');
        var head = line.slice(0, colon);
        var key = head.split(';')[0];
        var val = line.slice(colon + 1);
        if (inAlarm && alarm) {
          if (key === 'TRIGGER') {
            var rel = /(?:^|;)RELATED=([^;]+)/i.exec(head);
            if (rel) alarm.TRIGGER_RELATED = rel[1].toUpperCase();
          }
          alarm[key] = val;
        }
        else if (current) {
          if (key === 'SUMMARY' || key === 'DESCRIPTION' || key === 'CATEGORIES' || key === 'UID' || key === 'URL' || key === 'STATUS') {
            current[key] = val;
          } else {
            current[key] = val;
          }
        }
      }
    });
    return events;
  }

  return {
    escapeText: escapeText,
    foldLine: foldLine,
    byteLength: byteLength,
    toIcsDate: toIcsDate,
    addDaysIso: addDaysIso,
    buildEvent: buildEvent,
    buildCalendar: buildCalendar,
    unfoldLines: unfoldLines,
    validateCalendar: validateCalendar,
    parseCalendar: parseCalendar
  };
});
