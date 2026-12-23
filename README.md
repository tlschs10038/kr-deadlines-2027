# KR Deadlines 2027

한국 직장인·프리랜서·1인 사업자를 위한 **2027년 법정 세무·연말정산·4대보험·지방세·공휴일 마감 캘린더 & 원클릭 `.ics` 허브**입니다.

- 라이브: <https://tlschs10038.github.io/kr-deadlines-2027/>
- 전체 캘린더: <https://tlschs10038.github.io/kr-deadlines-2027/deadlines-2027.ics>
- 개인정보처리방침: <https://tlschs10038.github.io/kr-deadlines-2027/privacy.html>

## 수록 내용

2026년 12월 21일 기준 공식 기관 자료를 직접 확인해 정리한 **68개 일정**입니다.

| 분류 | 개수 | 주요 항목 |
| --- | ---: | --- |
| 연말정산 | 8 | 간소화 서비스 개통, 일괄제공 명단·동의, 지급명세서, 환급금 지급 기한 |
| 종합소득세 | 6 | 5월 확정신고, 성실신고확인, 분납, 11월 중간예납 |
| 부가세 | 6 | 1·4·7·10월 신고·납부, 간이과세자, 면세사업자 현황신고 |
| 지방세 | 9 | 자동차세, 재산세, 주민세, 개인지방소득세 |
| 사회보험 | 15 | 매월 4대보험료(12개월), 고용·산재/건강보험 보수총액, 국민연금 소득총액 |
| 공휴일 | 24 | 2027년 월력요항 기준 관공서 공휴일(대체공휴일 7일 포함) |

각 항목은 `분류`, `날짜(시작~마감)`, `대상`, `할 일`, `공식 출처 URL`, `검증 상태(공식 확정 / 매년 통례 참고)`를 포함합니다.

## 기능

- 월별 타임라인 / 카드 목록 전환
- 분류 필터, 월 필터, 키워드 검색
- 오늘 기준 D-day 배지와 다가오는 마감 TOP 5
- 전체 `.ics` 다운로드, 선택 분류만 `.ics` 다운로드, 개별 일정 `.ics` 다운로드
- RFC 5545 준수 `.ics` 생성
  - `DTSTART;VALUE=DATE` / `DTEND;VALUE=DATE` 종일 이벤트(종료일은 배타적 다음 날)
  - UTF-8, CRLF, 75옥텟 이하 줄바꿈
  - `TZID` 대신 `X-WR-TIMEZONE:Asia/Seoul`과 날짜 기반 종일 이벤트 사용
  - 세무·사회보험·지방세 일정은 하루 전 알림(`VALARM`) 포함 — 하루 일정은 `TRIGGER:-P1D`, 기간 일정(예: 5.1~5.31)은 `TRIGGER;RELATED=END:-P2D`(DTEND는 마감일 다음 날이므로 마감 전날에 울림), 일정 설명에 `접수·신고 기간: … (마감일 …)` 기재
- 광고·AdSense·`ads.txt` 없음
- `localStorage` / `sessionStorage` 미사용, 서버 전송 없음
- 정적 `deadlines-2027.ics` 파일을 저장소 루트에 함께 배포

## 공식 출처

- [국세청 2027년 세무일정](https://www.nts.go.kr/nts/ad/taxSchdul/selectList.do?mi=135747&taxYear=2027)
- [국세청 2026년 귀속 연말정산 안내 (2026.12.16.)](https://www.nts.go.kr/nts/na/ntt/selectNttInfo.do?bbsId=1028&mi=2201&nttSn=1356780)
- [국세청 연말정산 일괄제공 서비스 안내 (2026.12.2.)](https://www.nts.go.kr/nts/na/ntt/selectNttInfo.do?bbsId=1028&mi=2201&nttSn=1356610)
- [국세청 부가가치세 개요](https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7694)
- [우주항공청 「2027년 월력요항」 보도자료 (2026.6.29.)](https://www.kasa.go.kr/prog/plcyBrf/brief/kor/sub01_01_04/view.do?plcyBrfNo=431)
- [위택스 지방세 일정 안내](https://wetax.go.kr/tcp/loi/J030104M01.do)
- [사회보험통합징수포털 납부 안내](https://si4n.nhis.or.kr/popup/notiPopup.html)
- [국민건강보험법 시행령 제35조](https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1031690941)
- [국민연금공단 소득총액신고서 안내](https://www.nps.or.kr/pnsinfo/databbs/getOHAF0279M1.do?menuId=MN24000998&tmpltDataSn=294)
- [고용보험 및 산재보험의 보험료징수 등에 관한 법률](https://www.law.go.kr/LSW/lsRvsDocInfoR.do?lsiSeq=284441)

## 검증 상태 해석

- **공식 확정**: 국세청 2027년 세무일정, 국세청 연말정산 보도자료, 우주항공청 2027년 월력요항, 2027년 시행 법령처럼 공식 자료에서 2027년 날짜를 직접 확인한 항목
- **매년 통례 참고**: 위택스 연례 지방세 일정과 매월 10일 4대보험료처럼 매년 반복되는 일정. 2027년 주말·공휴일 순연은 반영했지만 실제 납기·금액은 지자체 고지서와 공단 안내를 최종 확인해야 합니다.

> 참고용 정보이며 세무·법률 자문이 아닙니다. 임시공휴일 지정, 세법 개정, 지방자치단체 고지에 따라 기한이 달라질 수 있습니다.

## 구조

```text
.
├── index.html                 # 메인 UI,SEO/JSON-LD
├── privacy.html               # 개인정보처리방침
├── deadlines-2027.ics         # 정적 전체 캘린더 파일(빌드 산출물)
├── sitemap.xml, robots.txt, llms.txt
├── favicon.svg
├── assets/
│   ├── css/styles.css
│   ├── img/og-cover.png       # 1200×630
│   └── js/
│       ├── data.js            # 68개 일정 데이터 + 출처
│       ├── core.js            # D-day·필터·정렬·그룹핑
│       ├── ics-core.js        # RFC 5545 생성·검증
│       └── app.js             # DOM 렌더링·다운로드
├── scripts/build-ics.js       # 정적 .ics 생성
└── tests/deadlines.test.js    # 데이터·필터·D-day·ICS·HTML 테스트
```

## 로컬 실행

```bash
# 정적 서버
python3 -m http.server 8765

# 정적 .ics 다시 만들기 (Node 18+)
node scripts/build-ics.js

# 테스트
npm test
# 또는
node --test tests/*.test.js
```

## 배포

GitHub Pages(`main` 브랜치 루트)로 배포합니다. 저장소 루트의 `index.html`과 `.nojekyll`을 그대로 게시합니다.
