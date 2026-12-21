(function (root, factory) {
  var core = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (root) root.KRDeadlinesCore = core;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var CATEGORY_ORDER = ['연말정산', '종합소득세', '부가세', '지방세', '사회보험', '공휴일'];
  var MONTH_LABELS = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];
  var WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

  function parseIsoParts(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
    if (!m) throw new Error('Invalid ISO date: ' + iso);
    return { y: Number(m[1]), m: Number(m[2]), d: Number(m[3]) };
  }

  function toUtcMs(iso) {
    var p = parseIsoParts(iso);
    return Date.UTC(p.y, p.m - 1, p.d);
  }

  function addDaysIso(iso, days) {
    var p = parseIsoParts(iso);
    var dt = new Date(Date.UTC(p.y, p.m - 1, p.d + days));
    return dt.toISOString().slice(0, 10);
  }

  function daysBetween(fromIso, toIso) {
    return Math.round((toUtcMs(toIso) - toUtcMs(fromIso)) / 86400000);
  }

  function weekdayIndex(iso) {
    return new Date(toUtcMs(iso)).getUTCDay();
  }

  function weekdayKo(iso) {
    return WEEKDAYS[weekdayIndex(iso)];
  }

  function formatMd(iso) {
    var p = parseIsoParts(iso);
    return p.m + '.' + p.d;
  }

  function formatDot(iso) {
    var p = parseIsoParts(iso);
    return p.y + '.' + String(p.m).padStart(2, '0') + '.' + String(p.d).padStart(2, '0');
  }

  function formatKorean(iso) {
    var p = parseIsoParts(iso);
    return p.y + '년 ' + p.m + '월 ' + p.d + '일 (' + weekdayKo(iso) + ')';
  }

  function formatRange(ev) {
    if (ev.dateStart === ev.dateEnd) return formatMd(ev.dateStart);
    return formatMd(ev.dateStart) + '~' + formatMd(ev.dateEnd);
  }

  function formatRangeFull(ev) {
    if (ev.dateStart === ev.dateEnd) return formatKorean(ev.dateStart);
    return formatKorean(ev.dateStart) + ' ~ ' + formatKorean(ev.dateEnd);
  }

  function todayIsoInSeoul(now) {
    var d = now instanceof Date ? now : new Date();
    var parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(d).reduce(function (acc, p) { acc[p.type] = p.value; return acc; }, {});
    return parts.year + '-' + parts.month + '-' + parts.day;
  }

  function ddayInfo(ev, todayIso) {
    var today = todayIso || todayIsoInSeoul();
    if (today < ev.dateStart) {
      var upcoming = daysBetween(today, ev.dateEnd);
      return { state: 'upcoming', days: upcoming, label: 'D-' + upcoming, sortDays: upcoming };
    }
    if (today <= ev.dateEnd) {
      var left = daysBetween(today, ev.dateEnd);
      if (left === 0) return { state: 'today', days: 0, label: '오늘 마감', sortDays: 0 };
      return { state: 'ongoing', days: left, label: 'D-' + left, sortDays: left };
    }
    var past = daysBetween(ev.dateEnd, today);
    return { state: 'past', days: -past, label: 'D+' + past, sortDays: -past };
  }

  function normalizeQuery(value) {
    return String(value || '').toLowerCase().replace(/\s+/g, '');
  }

  function categoryIndex(cat) {
    var i = CATEGORY_ORDER.indexOf(cat);
    return i === -1 ? 99 : i;
  }

  function sortEvents(list) {
    return list.slice().sort(function (a, b) {
      var ae = a.dateEnd, be = b.dateEnd;
      if (ae !== be) return ae < be ? -1 : 1;
      var as = a.dateStart, bs = b.dateStart;
      if (as !== bs) return as < bs ? -1 : 1;
      var ac = categoryIndex(a.category), bc = categoryIndex(b.category);
      if (ac !== bc) return ac - bc;
      return a.id < b.id ? -1 : (a.id > b.id ? 1 : 0);
    });
  }

  function filterEvents(events, options) {
    var opts = options || {};
    var categories = opts.categories;
    var hasCategoryFilter = categories && typeof categories.has === 'function';
    var month = opts.month == null || opts.month === '' || opts.month === 'all' ? null : Number(opts.month);
    var q = normalizeQuery(opts.query);

    return events.filter(function (ev) {
      if (hasCategoryFilter && !categories.has(ev.category)) return false;
      if (month && ev.month !== month) return false;
      if (!q) return true;
      var haystack = normalizeQuery([
        ev.title, ev.category, ev.target, ev.action, ev.note || '', ev.status,
        ev.dateStart, ev.dateEnd, formatMd(ev.dateStart), formatMd(ev.dateEnd),
        formatRange(ev), formatKorean(ev.dateEnd)
      ].join(' '));
      return haystack.indexOf(q) !== -1;
    });
  }

  function upcomingTop(events, todayIso, limit, options) {
    var opts = options || {};
    var today = todayIso || todayIsoInSeoul();
    var includeHolidays = opts.includeHolidays === true;
    var upcoming = events.filter(function (ev) {
      if (!includeHolidays && ev.category === '공휴일') return false;
      return ev.dateEnd >= today;
    });
    return sortEvents(upcoming).slice(0, limit || 5);
  }

  function groupByMonth(events) {
    var groups = [];
    for (var m = 1; m <= 12; m++) {
      var monthEvents = sortEvents(events.filter(function (ev) { return ev.month === m; }));
      if (monthEvents.length) groups.push({ month: m, label: MONTH_LABELS[m - 1], events: monthEvents });
    }
    return groups;
  }

  function countByCategory(events) {
    var counts = {};
    CATEGORY_ORDER.forEach(function (c) { counts[c] = 0; });
    events.forEach(function (ev) { counts[ev.category] = (counts[ev.category] || 0) + 1; });
    return counts;
  }

  function allCategoriesSet() {
    var s = new Set();
    CATEGORY_ORDER.forEach(function (c) { s.add(c); });
    return s;
  }

  return {
    CATEGORY_ORDER: CATEGORY_ORDER,
    MONTH_LABELS: MONTH_LABELS,
    WEEKDAYS: WEEKDAYS,
    parseIsoParts: parseIsoParts,
    toUtcMs: toUtcMs,
    addDaysIso: addDaysIso,
    daysBetween: daysBetween,
    weekdayIndex: weekdayIndex,
    weekdayKo: weekdayKo,
    formatMd: formatMd,
    formatDot: formatDot,
    formatKorean: formatKorean,
    formatRange: formatRange,
    formatRangeFull: formatRangeFull,
    todayIsoInSeoul: todayIsoInSeoul,
    ddayInfo: ddayInfo,
    normalizeQuery: normalizeQuery,
    sortEvents: sortEvents,
    filterEvents: filterEvents,
    upcomingTop: upcomingTop,
    groupByMonth: groupByMonth,
    countByCategory: countByCategory,
    allCategoriesSet: allCategoriesSet
  };
});
