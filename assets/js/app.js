(function () {
  'use strict';

  var data = window.KR_DEADLINES_DATA;
  var core = window.KRDeadlinesCore;
  var ics = window.KRDeadlinesIcs;
  if (!data || !core || !ics) {
    console.error('KR Deadlines: required scripts did not load.');
    return;
  }

  var CATEGORY_CLASS = {
    '연말정산': 'cat-ye',
    '종합소득세': 'cat-it',
    '부가세': 'cat-vat',
    '지방세': 'cat-local',
    '사회보험': 'cat-si',
    '공휴일': 'cat-holiday'
  };

  var state = {
    categories: core.allCategoriesSet(),
    query: '',
    month: 'all',
    view: 'timeline'
  };
  var today = core.todayIsoInSeoul();

  var els = {
    todayLabel: document.getElementById('todayLabel'),
    nextDday: document.getElementById('nextDday'),
    nextDate: document.getElementById('nextDate'),
    nextTitle: document.getElementById('nextTitle'),
    nextMeta: document.getElementById('nextMeta'),
    topList: document.getElementById('topList'),
    categoryFilters: document.getElementById('categoryFilters'),
    searchInput: document.getElementById('searchInput'),
    monthSelect: document.getElementById('monthSelect'),
    viewTimeline: document.getElementById('viewTimeline'),
    viewCards: document.getElementById('viewCards'),
    selectedIcs: document.getElementById('selectedIcs'),
    resetFilters: document.getElementById('resetFilters'),
    emptyReset: document.getElementById('emptyReset'),
    resultCount: document.getElementById('resultCount'),
    eventResults: document.getElementById('eventResults'),
    emptyState: document.getElementById('emptyState')
  };

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function catClass(ev) { return CATEGORY_CLASS[ev.category] || 'cat-ye'; }

  function ddayClass(dday) {
    if (dday.state === 'past') return 'past';
    if (dday.days <= 7) return 'urgent';
    if (dday.days <= 30) return 'soon';
    return '';
  }

  function statusLabel(status) {
    return status === '공식 확정' ? 'official' : 'reference';
  }

  function sourceLinksHtml(ev) {
    return (ev.sources || []).map(function (s) {
      return '<a href="' + escapeHtml(s.url) + '" target="_blank" rel="noopener">' +
        escapeHtml(s.label) + ' <span aria-hidden="true">↗</span></a>';
    }).join('');
  }

  function ddayPillHtml(ev) {
    var d = core.ddayInfo(ev, today);
    var cls = ddayClass(d);
    var title = d.state === 'past' ? '마감이 지난 일정' : (d.label === '오늘 마감' ? '오늘 마감' : d.label + ' 남음');
    return '<span class="dday-pill ' + cls + '" title="' + escapeHtml(title) + '">' + escapeHtml(d.label) + '</span>';
  }

  function statusChipHtml(ev) {
    return '<span class="status-chip ' + statusLabel(ev.status) + '">' + escapeHtml(ev.status) + '</span>';
  }

  function renderNext() {
    var top = core.upcomingTop(data.events, today, 1, { includeHolidays: false })[0];
    if (!top) top = core.upcomingTop(data.events, today, 1)[0];
    if (!top) return;
    var d = core.ddayInfo(top, today);
    els.todayLabel.textContent = '기준일 ' + core.formatDot(today);
    els.nextDday.textContent = d.label;
    els.nextDday.className = 'board-dday';
    els.nextDate.textContent = core.formatDot(top.dateEnd) + ' (' + core.weekdayKo(top.dateEnd) + ')';
    els.nextTitle.textContent = top.title;
    els.nextMeta.textContent = top.category + ' · ' + top.target;
  }

  function renderTop() {
    var items = core.upcomingTop(data.events, today, 5, { includeHolidays: false });
    els.topList.innerHTML = items.map(function (ev, idx) {
      var d = core.ddayInfo(ev, today);
      var source = ev.sources && ev.sources[0];
      return '<article class="top-card ' + catClass(ev) + '">' +
        '<div class="top-rank"><span>' + String(idx + 1).padStart(2, '0') + '</span>' + ddayPillHtml(ev) + '</div>' +
        '<p class="top-date">' + escapeHtml(core.formatRange(ev)) + ' (' + core.weekdayKo(ev.dateEnd) + ')</p>' +
        '<p class="ev-topline"><span class="cat-tag">' + escapeHtml(ev.category) + '</span></p>' +
        '<h3>' + escapeHtml(ev.title) + '</h3>' +
        '<p class="top-action">' + escapeHtml(ev.action) + '</p>' +
        '<div class="top-foot">' +
          (source ? '<a class="top-source" href="' + escapeHtml(source.url) + '" target="_blank" rel="noopener" aria-label="' + escapeHtml(source.label + ' 공식 출처 열기') + '">출처 <span aria-hidden="true">↗</span></a>' : '<span></span>') +
          '<button type="button" class="ics-mini" data-ics-id="' + escapeHtml(ev.id) + '" aria-label="' + escapeHtml(ev.title + ' 캘린더 파일 다운로드') + '">.ics 추가</button>' +
        '</div>' +
      '</article>';
    }).join('');
    renderNext();
  }

  function renderCategoryFilters() {
    var counts = core.countByCategory(data.events);
    els.categoryFilters.innerHTML = core.CATEGORY_ORDER.map(function (cat) {
      var id = 'cat-' + Object.keys(CATEGORY_CLASS).indexOf(cat);
      return '<label class="category-option ' + CATEGORY_CLASS[cat] + '" for="' + id + '">' +
        '<input id="' + id + '" type="checkbox" value="' + escapeHtml(cat) + '" checked>' +
        '<span class="cat-dot" aria-hidden="true"></span>' +
        '<span class="cat-name">' + escapeHtml(cat) + '</span>' +
        '<span class="cat-count">' + counts[cat] + '</span>' +
      '</label>';
    }).join('');

    els.categoryFilters.querySelectorAll('input[type="checkbox"]').forEach(function (input) {
      input.addEventListener('change', function () {
        if (input.checked) state.categories.add(input.value);
        else state.categories.delete(input.value);
        render();
      });
    });
  }

  function metaLineHtml(ev) {
    return '<div class="ev-topline"><span class="cat-tag">' + escapeHtml(ev.category) + '</span>' +
      statusChipHtml(ev) + ddayPillHtml(ev) + '</div>';
  }

  function noteHtml(ev) {
    return ev.note ? '<p class="ev-note">' + escapeHtml(ev.note) + '</p>' : '';
  }

  function renderTimeline(events) {
    var groups = core.groupByMonth(events);
    els.eventResults.innerHTML = groups.map(function (group) {
      return '<section class="month-group" aria-labelledby="month-' + group.month + '">' +
        '<div class="month-heading">' +
          '<span class="month-num">' + String(group.month).padStart(2, '0') + '</span>' +
          '<h3 class="month-label" id="month-' + group.month + '">' + group.label + '</h3>' +
          '<span class="month-count">' + group.events.length + '개 일정</span>' +
        '</div>' +
        '<div class="month-events">' +
          group.events.map(function (ev) {
            var isRange = ev.dateStart !== ev.dateEnd;
            return '<article class="event-row ' + catClass(ev) + '" id="ev-' + escapeHtml(ev.id) + '">' +
              '<div class="event-date">' +
                '<span class="ev-md">' + escapeHtml(core.formatMd(ev.dateStart)) + '</span>' +
                (isRange ? '<span class="ev-range">~ ' + escapeHtml(core.formatMd(ev.dateEnd)) + '</span>' : '') +
                '<span class="ev-wd">' + core.weekdayKo(ev.dateEnd) + '요일' + (isRange ? ' 마감' : '') + '</span>' +
              '</div>' +
              '<div class="ev-main">' +
                metaLineHtml(ev) +
                '<h3>' + escapeHtml(ev.title) + '</h3>' +
                '<p class="ev-action">' + escapeHtml(ev.action) + '</p>' +
                '<p class="ev-target"><b>대상</b> ' + escapeHtml(ev.target) + '</p>' +
                noteHtml(ev) +
                '<div class="ev-sources">' + sourceLinksHtml(ev) + '</div>' +
              '</div>' +
              '<div class="ev-side">' +
                '<button type="button" class="ev-add" data-ics-id="' + escapeHtml(ev.id) + '" aria-label="' + escapeHtml(ev.title + ' 캘린더 파일 다운로드') + '">내 캘린더에 추가</button>' +
              '</div>' +
            '</article>';
          }).join('') +
        '</div>' +
      '</section>';
    }).join('');
  }

  function renderCards(events) {
    els.eventResults.innerHTML = '<div class="card-grid">' + events.map(function (ev) {
      var isRange = ev.dateStart !== ev.dateEnd;
      var dateText = core.formatMd(ev.dateStart) + (isRange ? '–' + core.formatMd(ev.dateEnd) : '');
      return '<article class="event-card ' + catClass(ev) + '" id="ev-' + escapeHtml(ev.id) + '">' +
        '<div class="card-date-row">' +
          '<div class="card-date">' + escapeHtml(dateText) + '<small>' + core.weekdayKo(ev.dateEnd) + '요일' + (isRange ? ' 마감' : '') + '</small></div>' +
          ddayPillHtml(ev) +
        '</div>' +
        '<div class="ev-topline"><span class="cat-tag">' + escapeHtml(ev.category) + '</span>' + statusChipHtml(ev) + '</div>' +
        '<h3>' + escapeHtml(ev.title) + '</h3>' +
        '<p class="ev-action">' + escapeHtml(ev.action) + '</p>' +
        '<p class="ev-target"><b>대상</b> ' + escapeHtml(ev.target) + '</p>' +
        noteHtml(ev) +
        '<div class="ev-sources">' + sourceLinksHtml(ev) + '</div>' +
        '<button type="button" class="ev-add" data-ics-id="' + escapeHtml(ev.id) + '" aria-label="' + escapeHtml(ev.title + ' 캘린더 파일 다운로드') + '">내 캘린더에 추가</button>' +
      '</article>';
    }).join('') + '</div>';
  }

  function selectedEventsCount() {
    return data.events.filter(function (ev) { return state.categories.has(ev.category); }).length;
  }

  function render() {
    var filtered = core.filterEvents(data.events, {
      categories: state.categories,
      query: state.query,
      month: state.month
    });
    var sorted = core.sortEvents(filtered);

    els.resultCount.innerHTML = '총 <strong>' + sorted.length + '</strong>개 일정' +
      (state.categories.size === core.CATEGORY_ORDER.length ? '' : ' · ' + state.categories.size + '개 분류 선택');

    var n = selectedEventsCount();
    els.selectedIcs.disabled = state.categories.size === 0;
    var hint = document.querySelector('.filter-export .hint');
    if (hint) {
      hint.textContent = state.categories.size === 0
        ? '분류를 하나 이상 체크하면 내려받을 수 있습니다.'
        : '현재 체크한 분류의 일정 ' + n + '개를 새 파일로 담습니다.';
    }

    els.viewTimeline.setAttribute('aria-pressed', state.view === 'timeline' ? 'true' : 'false');
    els.viewCards.setAttribute('aria-pressed', state.view === 'cards' ? 'true' : 'false');

    if (!sorted.length) {
      els.eventResults.innerHTML = '';
      els.emptyState.hidden = false;
      return;
    }
    els.emptyState.hidden = true;
    if (state.view === 'cards') renderCards(sorted);
    else renderTimeline(sorted);
  }

  function downloadText(filename, text, mime) {
    var blob = new Blob([text], { type: mime || 'text/calendar;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function sortedForExport(events) {
    return core.sortEvents(events);
  }

  function downloadOne(eventId) {
    var ev = data.events.find(function (item) { return item.id === eventId; });
    if (!ev) return;
    var text = ics.buildCalendar([ev], {
      dtstamp: data.generatedAt,
      canonical: data.canonical,
      disclaimer: data.disclaimer,
      calendarName: '[KR Deadlines] ' + ev.title,
      calendarDescription: ev.category + ' · ' + ev.title + ' — ' + data.disclaimer
    });
    var check = ics.validateCalendar(text);
    if (!check.ok) {
      console.error('ICS validation failed', check.errors);
      return;
    }
    downloadText('kr-deadlines-2027-' + ev.id + '.ics', text);
  }

  function downloadSelected() {
    if (!state.categories.size) return;
    var events = data.events.filter(function (ev) { return state.categories.has(ev.category); });
    var labels = core.CATEGORY_ORDER.filter(function (c) { return state.categories.has(c); });
    var suffix = labels.length === core.CATEGORY_ORDER.length ? 'all' : labels.join('-');
    var text = ics.buildCalendar(sortedForExport(events), {
      dtstamp: data.generatedAt,
      canonical: data.canonical,
      disclaimer: data.disclaimer,
      calendarName: '대한민국 2027 마감 캘린더 — ' + labels.join('·'),
      calendarDescription: '선택 분류: ' + labels.join(', ') + '. ' + data.disclaimer
    });
    var check = ics.validateCalendar(text);
    if (!check.ok) {
      console.error('ICS validation failed', check.errors);
      return;
    }
    downloadText('kr-deadlines-2027-' + suffix + '.ics', text);
  }

  function resetFilters() {
    state.categories = core.allCategoriesSet();
    state.query = '';
    state.month = 'all';
    els.searchInput.value = '';
    els.monthSelect.value = 'all';
    els.categoryFilters.querySelectorAll('input[type="checkbox"]').forEach(function (input) {
      input.checked = true;
    });
    render();
  }

  function bindEvents() {
    els.searchInput.addEventListener('input', function () {
      state.query = els.searchInput.value;
      render();
    });
    els.monthSelect.addEventListener('change', function () {
      state.month = els.monthSelect.value;
      render();
    });
    els.viewTimeline.addEventListener('click', function () {
      state.view = 'timeline';
      render();
    });
    els.viewCards.addEventListener('click', function () {
      state.view = 'cards';
      render();
    });
    els.selectedIcs.addEventListener('click', downloadSelected);
    els.resetFilters.addEventListener('click', resetFilters);
    els.emptyReset.addEventListener('click', resetFilters);

    document.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-ics-id]') : null;
      if (!btn) return;
      downloadOne(btn.getAttribute('data-ics-id'));
    });
  }

  renderCategoryFilters();
  renderTop();
  render();
  bindEvents();
})();
