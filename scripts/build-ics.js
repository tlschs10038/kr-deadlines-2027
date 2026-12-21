#!/usr/bin/env node
'use strict';

var fs = require('fs');
var path = require('path');
var data = require('../assets/js/data.js');
var core = require('../assets/js/core.js');
var ics = require('../assets/js/ics-core.js');

var root = path.resolve(__dirname, '..');
var outFile = path.join(root, 'deadlines-2027.ics');

var sorted = core.sortEvents(data.events);

var text = ics.buildCalendar(sorted, {
  dtstamp: data.generatedAt,
  canonical: data.canonical,
  disclaimer: data.disclaimer,
  calendarName: '대한민국 2027 세무·4대보험·지방세 마감 캘린더',
  calendarDescription: '2027년 연말정산·종합소득세·부가세·지방세·4대보험·공휴일 마감 일정. 참고용이며 최종 기한은 공식 기관 공고를 확인하세요.'
});

var check = ics.validateCalendar(text);
if (!check.ok) {
  console.error('ICS validation failed:', check.errors);
  process.exit(1);
}

fs.writeFileSync(outFile, text, 'utf8');
console.log('Wrote ' + path.relative(root, outFile) + ' — ' + check.stats.events + ' events, ' + check.stats.alarms + ' alarms, ' + check.stats.physicalLines + ' physical lines');
