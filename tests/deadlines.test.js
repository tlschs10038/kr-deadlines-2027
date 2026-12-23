'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const data = require('../assets/js/data.js');
const core = require('../assets/js/core.js');
const ics = require('../assets/js/ics-core.js');

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));
const eventById = (id) => data.events.find((ev) => ev.id === id);
const TODAY = '2026-12-21';

const OFFICIAL_DOMAINS = [
  'nts.go.kr', 'kasa.go.kr', 'wetax.go.kr', 'law.go.kr', 'nhis.or.kr', 'nps.or.kr'
];
function isOfficialUrl(url) {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' && OFFICIAL_DOMAINS.some((d) => u.hostname === d || u.hostname.endsWith('.' + d));
  } catch { return false; }
}

const EXPECTED_HOLIDAYS = [
  ['2027-01-01', '신정'], ['2027-02-06', '설날 연휴'], ['2027-02-07', '설날'], ['2027-02-08', '설날 연휴'],
  ['2027-02-09', '대체공휴일 (설날)'], ['2027-03-01', '삼일절'], ['2027-05-01', '노동절'],
  ['2027-05-03', '대체공휴일 (노동절)'], ['2027-05-05', '어린이날'], ['2027-05-13', '부처님오신날'],
  ['2027-06-06', '현충일'], ['2027-07-17', '제헌절'], ['2027-07-19', '대체공휴일 (제헌절)'],
  ['2027-08-15', '광복절'], ['2027-08-16', '대체공휴일 (광복절)'], ['2027-09-14', '추석 연휴'],
  ['2027-09-15', '추석'], ['2027-09-16', '추석 연휴'], ['2027-10-03', '개천절'],
  ['2027-10-04', '대체공휴일 (개천절)'], ['2027-10-09', '한글날'], ['2027-10-11', '대체공휴일 (한글날)'],
  ['2027-12-25', '기독탄신일'], ['2027-12-27', '대체공휴일 (기독탄신일)']
];

test('데이터: 6개 필수 분류와 68개 일정', () => {
  assert.deepEqual(data.categories, ['연말정산', '종합소득세', '부가세', '지방세', '사회보험', '공휴일']);
  assert.equal(data.events.length, 68);
  const counts = core.countByCategory(data.events);
  assert.deepEqual(counts, { '연말정산': 8, '종합소득세': 6, '부가세': 6, '지방세': 9, '사회보험': 15, '공휴일': 24 });
});

test('데이터: 모든 항목에 필수 필드와 2027년 날짜 범위가 있다', () => {
  const ids = new Set();
  for (const ev of data.events) {
    assert.match(ev.id, /^[a-z0-9-]+$/, ev.id);
    assert.ok(!ids.has(ev.id), '중복 id: ' + ev.id);
    ids.add(ev.id);
    assert.ok(core.CATEGORY_ORDER.includes(ev.category), ev.id + ' category');
    assert.ok(ev.title && ev.target && ev.action, ev.id + ' text fields');
    assert.match(ev.dateStart, /^2027-\d{2}-\d{2}$/, ev.id + ' dateStart');
    assert.match(ev.dateEnd, /^2027-\d{2}-\d{2}$/, ev.id + ' dateEnd');
    assert.ok(ev.dateEnd >= ev.dateStart, ev.id + ' date order');
    assert.ok(ev.month >= 1 && ev.month <= 12 && Number.isInteger(ev.month), ev.id + ' month');
    assert.ok(['공식 확정', '매년 통례 참고'].includes(ev.status), ev.id + ' status');
    assert.ok(Array.isArray(ev.sources) && ev.sources.length > 0, ev.id + ' sources');
    for (const s of ev.sources) {
      assert.ok(s.label && s.url, ev.id + ' source missing');
    }
  }
});

test('데이터: 모든 공식 출처가 HTTPS 공식 기관 도메인이다', () => {
  for (const ev of data.events) {
    for (const s of ev.sources) {
      assert.ok(isOfficialUrl(s.url), ev.id + ' 비공식 또는 비HTTPS URL: ' + s.url);
    }
  }
});

test('데이터: 2027년 공휴일 24일이 월력요항 목록과 정확히 일치한다', () => {
  const actual = data.events.filter((ev) => ev.category === '공휴일')
    .map((ev) => [ev.dateStart, ev.title]).sort((a, b) => a[0].localeCompare(b[0]));
  assert.deepEqual(actual, EXPECTED_HOLIDAYS);
  assert.equal(actual.filter((x) => x[1].startsWith('대체공휴일')).length, 7);
});

test('데이터: 국세청 2027년 세무일정 핵심 날짜가 일치한다', () => {
  const expected = {
    'vat-2026-q2': '2027-01-25',
    'vat-2026-simplified': '2027-01-25',
    'vat-2026-exempt-status': '2027-02-10',
    'vat-2027-q1-pre': '2027-04-26',
    'vat-2027-q1-final': '2027-07-26',
    'vat-2027-q2-pre': '2027-10-25',
    'it-midpayment-installment-2026': '2027-02-01',
    'it-final-return': '2027-05-31',
    'it-honest-return': '2027-06-30',
    'it-installment-may': '2027-08-02',
    'it-installment-honest': '2027-08-31',
    'it-midpayment-2027': '2027-11-30'
  };
  for (const [id, date] of Object.entries(expected)) {
    assert.equal(eventById(id).dateEnd, date, id);
  }
});

test('데이터: 국세청 연말정산 2027년 일정이 보도자료와 일치한다', () => {
  const expected = {
    'ye-company-roster': '2027-01-14',
    'ye-simplified-open': '2027-01-15',
    'ye-medical-center': '2027-01-17',
    'ye-consent-deadline': '2027-01-19',
    'ye-data-provided': '2027-01-20',
    'ye-payment-statement': '2027-03-10',
    'ye-refund-claim': '2027-03-10',
    'ye-refund-payment': '2027-04-09'
  };
  for (const [id, date] of Object.entries(expected)) {
    assert.equal(eventById(id).dateEnd, date, id);
  }
  assert.equal(eventById('ye-medical-center').dateStart, '2027-01-15');
});

test('데이터: 지방세·4대보험의 주말·공휴일 순연이 반영됐다', () => {
  assert.equal(eventById('local-car-annual-jan').dateStart, '2027-01-16');
  assert.equal(eventById('local-car-annual-jan').dateEnd, '2027-02-01');
  assert.equal(eventById('local-property-1st').dateEnd, '2027-08-02');
  const insurance = data.events.filter((ev) => ev.id.startsWith('si-monthly-'))
    .sort((a, b) => a.id.localeCompare(b.id)).map((ev) => ev.dateEnd);
  assert.deepEqual(insurance, [
    '2027-01-11', '2027-02-10', '2027-03-10', '2027-04-12', '2027-05-10', '2027-06-10',
    '2027-07-12', '2027-08-10', '2027-09-10', '2027-10-12', '2027-11-10', '2027-12-10'
  ]);
  // 주말·대체공휴일에 걸린 4대보험료 납부일이 실제 영업일인지 확인
  for (const iso of ['2027-01-11', '2027-04-12', '2027-07-12', '2027-10-12']) {
    assert.ok(![0, 6].includes(core.weekdayIndex(iso)), iso + ' must be weekday');
  }
});

test('D-day: 기준일 2026-12-21의 단일·기간 일정 라벨', () => {
  assert.equal(core.ddayInfo({ dateStart: '2027-01-01', dateEnd: '2027-01-01' }, TODAY).label, 'D-11');
  assert.equal(core.ddayInfo({ dateStart: '2027-01-25', dateEnd: '2027-01-25' }, TODAY).label, 'D-35');
  assert.equal(core.ddayInfo({ dateStart: '2027-05-31', dateEnd: '2027-05-31' }, TODAY).label, 'D-161');

  const range = { dateStart: '2027-01-15', dateEnd: '2027-01-17' };
  assert.equal(core.ddayInfo(range, '2027-01-16').label, 'D-1');
  assert.equal(core.ddayInfo(range, '2027-01-17').label, '오늘 마감');
  assert.equal(core.ddayInfo(range, '2027-01-18').label, 'D+1');
  assert.equal(core.ddayInfo(range, '2027-01-18').state, 'past');
  assert.equal(core.ddayInfo(range, '2027-01-16').state, 'ongoing');
});

test('필터: 분류·월·키워드 검색', () => {
  const onlyHoliday = core.filterEvents(data.events, { categories: new Set(['공휴일']) });
  assert.equal(onlyHoliday.length, 24);
  const onlyYe = core.filterEvents(data.events, { categories: new Set(['연말정산']) });
  assert.equal(onlyYe.length, 8);
  const twoCats = core.filterEvents(data.events, { categories: new Set(['부가세', '지방세']) });
  assert.equal(twoCats.length, 15);

  const may = core.filterEvents(data.events, { categories: core.allCategoriesSet(), month: 5 });
  assert.equal(may.length, 8);
  assert.ok(may.every((ev) => ev.month === 5));

  const simplified = core.filterEvents(data.events, { categories: core.allCategoriesSet(), query: '간소화' });
  assert.ok(simplified.some((ev) => ev.id === 'ye-simplified-open'));
  assert.ok(simplified.some((ev) => ev.id === 'ye-consent-deadline'));

  const may31 = core.filterEvents(data.events, { categories: core.allCategoriesSet(), query: '5월 31일' });
  assert.ok(may31.some((ev) => ev.id === 'it-final-return'));
  assert.ok(may31.some((ev) => ev.id === 'local-income-tax-final'));

  const insurance = core.filterEvents(data.events, { categories: core.allCategoriesSet(), query: '4대보험' });
  assert.equal(insurance.length, 12);
});

test('정렬·TOP 5: 공휴일을 제외하고 마감일 가까운 순', () => {
  const top = core.upcomingTop(data.events, TODAY, 5);
  assert.deepEqual(top.map((ev) => ev.id), [
    'si-monthly-01', 'ye-company-roster', 'ye-simplified-open', 'ye-medical-center', 'ye-consent-deadline'
  ]);
  assert.ok(top.every((ev) => ev.category !== '공휴일'));
  assert.deepEqual(top.map((ev) => ev.dateEnd), [...top.map((ev) => ev.dateEnd)].sort());
});

test('그룹핑: 1~12월 그룹 합계가 전체 일정 수와 같다', () => {
  const groups = core.groupByMonth(data.events);
  assert.equal(groups.length, 12);
  assert.deepEqual(groups.map((g) => g.month), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  assert.equal(groups.reduce((n, g) => n + g.events.length, 0), 68);
});

test('RFC 5545: 텍스트 이스케이프와 75옥텟 줄바꿈', () => {
  assert.equal(ics.escapeText('a,b;c\\d\ne'), 'a\\,b\\;c\\\\d\\ne');
  const long = '가'.repeat(80) + ', test; line\\with';
  const folded = ics.foldLine(long);
  for (const line of folded.split('\r\n')) {
    assert.ok(Buffer.byteLength(line, 'utf8') <= 75, 'line too long: ' + Buffer.byteLength(line, 'utf8'));
  }
  assert.deepEqual(ics.unfoldLines(folded + '\r\n'), [long]);
});

test('RFC 5545: 전체 캘린더 생성·검증 및 알림 수', () => {
  const text = ics.buildCalendar(core.sortEvents(data.events), {
    dtstamp: data.generatedAt, canonical: data.canonical, disclaimer: data.disclaimer
  });
  const result = ics.validateCalendar(text);
  assert.equal(result.ok, true, result.errors.join('\n'));
  assert.equal(result.stats.events, 68);
  assert.equal(result.stats.alarms, 44);
  assert.ok(text.startsWith('BEGIN:VCALENDAR\r\n'));
  assert.ok(text.endsWith('END:VCALENDAR\r\n'));
  assert.ok(text.includes('DTSTART;VALUE=DATE:20270114'));
  assert.ok(text.includes('TZID') === false, '종일 이벤트에는 TZID를 사용하지 않는다');
  assert.ok(text.includes('X-WR-TIMEZONE:Asia/Seoul'));
});

test('정적 deadlines-2027.ics: 존재·재현성·문법 검증', () => {
  assert.ok(exists('deadlines-2027.ics'));
  const file = read('deadlines-2027.ics');
  const expected = ics.buildCalendar(core.sortEvents(data.events), {
    dtstamp: data.generatedAt,
    canonical: data.canonical,
    disclaimer: data.disclaimer,
    calendarName: '대한민국 2027 세무·4대보험·지방세 마감 캘린더',
    calendarDescription: '2027년 연말정산·종합소득세·부가세·지방세·4대보험·공휴일 마감 일정. 참고용이며 최종 기한은 공식 기관 공고를 확인하세요.'
  });
  assert.equal(file, expected, '정적 .ics가 build-ics.js 결과와 다릅니다');
  const result = ics.validateCalendar(file);
  assert.equal(result.ok, true, result.errors.join('\n'));
  assert.equal(result.stats.events, 68);
});

test('RFC 5545: 각 VEVENT 필수 필드·UID·종일 DTEND 규칙', () => {
  const parsed = ics.parseCalendar(read('deadlines-2027.ics'));
  assert.equal(parsed.length, 68);
  const uids = new Set();
  for (const ev of parsed) {
    for (const key of ['UID', 'DTSTAMP', 'DTSTART', 'DTEND', 'SUMMARY', 'DESCRIPTION', 'CATEGORIES', 'URL', 'STATUS']) {
      assert.ok(ev[key], 'missing ' + key);
    }
    assert.ok(!uids.has(ev.UID), 'duplicate UID ' + ev.UID);
    uids.add(ev.UID);
    assert.match(ev.DTSTART, /^\d{8}$/);
    assert.match(ev.DTEND, /^\d{8}$/);
    assert.ok(ev.DTEND > ev.DTSTART, ev.UID + ' DTEND must be after DTSTART');
    assert.match(ev.DTSTAMP, /^\d{8}T\d{6}Z$/);
    assert.ok(['CONFIRMED', 'TENTATIVE'].includes(ev.STATUS));
  }
});

test('ICS: 개별 일정 1건과 선택 분류 6건 생성', () => {
  const one = ics.buildCalendar([eventById('vat-2026-q2')], { dtstamp: data.generatedAt });
  let check = ics.validateCalendar(one);
  assert.equal(check.ok, true, check.errors.join('\n'));
  assert.equal(check.stats.events, 1);
  assert.ok(one.includes('SUMMARY:[부가세] 2026년 2기 부가가치세 확정신고·납부'));
  assert.ok(one.includes('DTSTART;VALUE=DATE:20270125'));
  assert.ok(one.includes('DTEND;VALUE=DATE:20270126'));

  const vat = core.sortEvents(data.events.filter((ev) => ev.category === '부가세'));
  const selected = ics.buildCalendar(vat, { dtstamp: data.generatedAt, calendarName: '대한민국 2027 마감 캘린더 — 부가세' });
  check = ics.validateCalendar(selected);
  assert.equal(check.ok, true, check.errors.join('\n'));
  assert.equal(check.stats.events, 6);
  assert.ok(selected.includes('CATEGORIES:부가세'));
  assert.ok(!selected.includes('CATEGORIES:지방세'));
});

test('ICS: 기간 일정은 종료일 다음 날을 배타적 DTEND로 쓴다', () => {
  const range = eventById('it-final-return');
  const one = ics.buildCalendar([range], { dtstamp: data.generatedAt });
  assert.ok(one.includes('DTSTART;VALUE=DATE:20270501'));
  assert.ok(one.includes('DTEND;VALUE=DATE:20270601'));
  assert.ok(one.includes('DTSTART;VALUE=DATE:20270116') === false);
  assert.ok(one.includes('TRIGGER;RELATED=END:-P2D'), '기간 일정 알림은 마감(DTEND) 기준이어야 한다');
  const parsedOne = ics.parseCalendar(one)[0];
  assert.ok(parsedOne.DESCRIPTION.includes('접수·신고 기간: 2027-05-01 ~ 2027-05-31 (마감일 2027-05-31)'), '기간을 일정 설명에 적는다');
  const car = ics.buildCalendar([eventById('local-car-annual-jan')], { dtstamp: data.generatedAt });
  assert.ok(car.includes('DTSTART;VALUE=DATE:20270116'));
  assert.ok(car.includes('DTEND;VALUE=DATE:20270202'));
});

test('ICS: VALARM은 공휴일을 제외한 일정에만 포함되고 마감 하루 전에 울린다', () => {
  const parsed = ics.parseCalendar(read('deadlines-2027.ics'));
  const byUid = new Map(data.events.map((e) => [e.id + '.kr-deadlines-2027@tlschs10038.github.io', e]));
  const isoMs = (iso) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10));
  for (const ev of parsed) {
    if (ev.CATEGORIES === '공휴일') {
      assert.ok(!ev._alarms || ev._alarms.length === 0, '공휴일에 알림이 있음: ' + ev.UID);
    } else {
      const src = byUid.get(ev.UID);
      assert.ok(src, '알 수 없는 UID: ' + ev.UID);
      assert.equal(ev._alarms?.length, 1, '알림 누락: ' + ev.UID);
      const alarm = ev._alarms[0];
      assert.equal(alarm.ACTION, 'DISPLAY');
      const dtendMs = isoMs(`${ev.DTEND.slice(0, 4)}-${ev.DTEND.slice(4, 6)}-${ev.DTEND.slice(6, 8)}`);
      let fireMs;
      if (src.dateStart === src.dateEnd) {
        assert.equal(alarm.TRIGGER, '-P1D');
        assert.equal(alarm.TRIGGER_RELATED, undefined);
        fireMs = isoMs(`${ev.DTSTART.slice(0, 4)}-${ev.DTSTART.slice(4, 6)}-${ev.DTSTART.slice(6, 8)}`) - 86400000;
      } else {
        // DTEND는 마감일 다음 날(배타적)이므로 RELATED=END −P2D가 마감 하루 전이 된다.
        assert.equal(alarm.TRIGGER, '-P2D');
        assert.equal(alarm.TRIGGER_RELATED, 'END');
        fireMs = dtendMs - 2 * 86400000;
      }
      assert.equal(fireMs, isoMs(src.dateEnd) - 86400000, '알림이 마감 하루 전에 울려야 한다: ' + ev.UID);
    }
  }
});

test('ICS: validateCalendar가 알람 필드 오류를 잡는다', () => {
  const base = ics.buildCalendar([eventById('vat-2026-q2')], { dtstamp: data.generatedAt });
  assert.equal(ics.validateCalendar(base).ok, true);
  assert.equal(ics.validateCalendar(base.replace('TRIGGER:-P1D\r\n', '')).ok, false, 'TRIGGER 없는 알람');
  assert.equal(ics.validateCalendar(base.replace('TRIGGER:-P1D', 'TRIGGER;RELATED=SIDEWAYS:-P1D')).ok, false, '잘못된 RELATED 값');
  assert.equal(ics.validateCalendar(base.replace('TRIGGER:-P1D', 'TRIGGER:nonsense')).ok, false, '잘못된 TRIGGER 형식');
});

test('ICS: 줄당 75옥텟·CRLF·헤더 필수 요소', () => {
  const file = read('deadlines-2027.ics');
  const lines = file.split('\r\n');
  assert.ok(lines.every((line) => Buffer.byteLength(line, 'utf8') <= 75));
  assert.ok(!file.replace(/\r\n/g, '').match(/[\r\n]/));
  assert.ok(lines.includes('VERSION:2.0'));
  assert.ok(lines.some((line) => line.startsWith('PRODID:')));
  assert.ok(lines.includes('CALSCALE:GREGORIAN'));
  assert.ok(lines.includes('METHOD:PUBLISH'));
  assert.ok(lines.some((line) => line.startsWith('X-WR-CALNAME:')));
});

test('HTML: SEO 메타·OG·트위터·파비콘·OG 이미지 크기', () => {
  const html = read('index.html');
  assert.match(html, /<title>2027 법정 마감 캘린더/);
  assert.match(html, /<meta name="description" content="[^"]+"/);
  assert.match(html, /<link rel="canonical" href="https:\/\/tlschs10038\.github\.io\/kr-deadlines-2027\/">/);
  assert.match(html, /<meta property="og:title" content="[^"]+"/);
  assert.match(html, /<meta property="og:image" content="https:\/\/tlschs10038\.github\.io\/kr-deadlines-2027\/assets\/img\/og-cover\.png">/);
  assert.match(html, /<meta property="og:image:width" content="1200">/);
  assert.match(html, /<meta property="og:image:height" content="630">/);
  assert.match(html, /<meta name="twitter:card" content="summary_large_image">/);
  assert.match(html, /<link rel="icon" href="\.\/favicon\.svg"/);
  assert.ok(exists('assets/img/og-cover.png'));
  const png = fs.readFileSync(path.join(ROOT, 'assets/img/og-cover.png'));
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
});

test('HTML: JSON-LD WebApplication + FAQPage가 유효하다', () => {
  const html = read('index.html');
  const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(m, 'JSON-LD script not found');
  const json = JSON.parse(m[1]);
  const graph = json['@graph'];
  assert.ok(Array.isArray(graph));
  const webapp = graph.find((x) => x['@type'] === 'WebApplication');
  const faq = graph.find((x) => x['@type'] === 'FAQPage');
  assert.ok(webapp && faq);
  assert.equal(webapp.isAccessibleForFree, true);
  assert.equal(faq.mainEntity.length, 6);
  assert.equal((html.match(/<details>/g) || []).length, 6);
  assert.ok(webapp.featureList.some((f) => f.includes('.ics')));
});

test('접근성: skip link·main id·입력 label·aria-pressed·no-JS 안내', () => {
  const html = read('index.html');
  assert.match(html, /<a class="skip-link" href="#main">/);
  assert.match(html, /<main id="main">/);
  assert.match(html, /<label[^>]*for="searchInput"/);
  assert.match(html, /<label[^>]*for="monthSelect"/);
  assert.match(html, /id="viewTimeline"[^>]*aria-pressed="true"/);
  assert.match(html, /id="viewCards"[^>]*aria-pressed="false"/);
  assert.match(html, /id="resultCount"[^>]*aria-live="polite"/);
  assert.ok(html.includes('본문으로 건너뛰기'));
});

test('법적 안전: 광고·추적 코드와 저장소 사용이 없다', () => {
  assert.equal(exists('ads.txt'), false);
  const html = read('index.html');
  assert.ok(!html.includes('adsbygoogle'));
  assert.ok(!html.includes('googletagmanager'));
  assert.ok(!html.includes('googlesyndication'));
  const jsFiles = ['assets/js/data.js', 'assets/js/core.js', 'assets/js/ics-core.js', 'assets/js/app.js'];
  for (const file of jsFiles) {
    const src = read(file);
    assert.ok(!/\blocalStorage\b/.test(src), file + ' uses localStorage');
    assert.ok(!/\bsessionStorage\b/.test(src), file + ' uses sessionStorage');
    assert.ok(!/document\.cookie/.test(src), file + ' uses document.cookie');
  }
  const htmlForbidden = /<script[^>]+(?:googletagmanager|googlesyndication|adsbygoogle)/i;
  assert.ok(!htmlForbidden.test(html));
});

test('필수 파일·내부 링크·교차 링크가 모두 존재한다', () => {
  for (const file of ['index.html', 'privacy.html', '404.html', 'deadlines-2027.ics', 'favicon.svg', 'robots.txt', 'sitemap.xml', 'llms.txt', 'README.md', 'assets/css/styles.css', 'assets/img/og-cover.png']) {
    assert.ok(exists(file), 'missing ' + file);
  }
  const html = read('index.html');
  const urls = [
    'https://tlschs10038.github.io/calc/year-end-tax/',
    'https://tlschs10038.github.io/calc/car-tax.html',
    'https://tlschs10038.github.io/calc/gift-tax.html',
    'https://tlschs10038.github.io/calc/property-tax.html',
    'https://tlschs10038.github.io/calc/vat.html',
    'https://tlschs10038.github.io/tools/date-calc/'
  ];
  for (const url of urls) assert.ok(html.includes(url), 'missing cross link ' + url);

  // 로컬 href/src가 실제 파일을 가리키는지 확인
  const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (/^(https?:|#|mailto:|data:)/.test(ref)) continue;
    const clean = ref.split('#')[0].split('?')[0];
    if (!clean || clean === './') continue;
    assert.ok(exists(clean.replace(/^\.\//, '')), 'broken local reference: ' + ref);
  }

  const robots = read('robots.txt');
  assert.ok(robots.includes('Sitemap: https://tlschs10038.github.io/kr-deadlines-2027/sitemap.xml'));
  const sitemap = read('sitemap.xml');
  assert.ok(sitemap.includes('https://tlschs10038.github.io/kr-deadlines-2027/'));
  assert.ok(sitemap.includes('privacy.html'));
  const llms = read('llms.txt');
  assert.ok(llms.includes('수록 일정: 68개'));
  assert.ok(llms.includes('공식 확정'));
  assert.ok(llms.includes('매년 통례 참고'));
});

test('privacy.html: 로컬 처리·광고 없음·시행일 명시', () => {
  const html = read('privacy.html');
  assert.match(html, /<title>개인정보처리방침/);
  assert.ok(html.includes('localStorage'));
  assert.ok(html.includes('sessionStorage'));
  assert.ok(html.includes('광고 코드'));
  assert.ok(html.includes('시행일 2026년 12월 21일'));
  assert.ok(html.includes('href="./"'));
});
