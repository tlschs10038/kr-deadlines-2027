(function (root, factory) {
  var data = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = data;
  if (root) root.KR_DEADLINES_DATA = data;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var SOURCES = {
    ntsCalendar: 'https://www.nts.go.kr/nts/ad/taxSchdul/selectList.do?mi=135747&taxYear=2027',
    ntsJan: 'https://www.nts.go.kr/nts/ad/taxSchdul/selectList.do?mi=135747&taxMonth=01&taxYear=2027',
    ntsFeb: 'https://www.nts.go.kr/nts/ad/taxSchdul/selectList.do?mi=135747&taxMonth=02&taxYear=2027',
    ntsMar: 'https://www.nts.go.kr/nts/ad/taxSchdul/selectList.do?mi=135747&taxMonth=03&taxYear=2027',
    ntsApr: 'https://www.nts.go.kr/nts/ad/taxSchdul/selectList.do?mi=135747&taxMonth=04&taxYear=2027',
    ntsMay: 'https://www.nts.go.kr/nts/ad/taxSchdul/selectList.do?mi=135747&taxMonth=05&taxYear=2027',
    ntsJun: 'https://www.nts.go.kr/nts/ad/taxSchdul/selectList.do?mi=135747&taxMonth=06&taxYear=2027',
    ntsJul: 'https://www.nts.go.kr/nts/ad/taxSchdul/selectList.do?mi=135747&taxMonth=07&taxYear=2027',
    ntsAug: 'https://www.nts.go.kr/nts/ad/taxSchdul/selectList.do?mi=135747&taxMonth=08&taxYear=2027',
    ntsOct: 'https://www.nts.go.kr/nts/ad/taxSchdul/selectList.do?mi=135747&taxMonth=10&taxYear=2027',
    ntsNov: 'https://www.nts.go.kr/nts/ad/taxSchdul/selectList.do?mi=135747&taxMonth=11&taxYear=2027',
    ntsDec: 'https://www.nts.go.kr/nts/ad/taxSchdul/selectList.do?mi=135747&taxMonth=12&taxYear=2027',
    ntsYearEnd: 'https://www.nts.go.kr/nts/na/ntt/selectNttInfo.do?bbsId=1028&mi=2201&nttSn=1356780',
    ntsBatch: 'https://www.nts.go.kr/nts/na/ntt/selectNttInfo.do?bbsId=1028&mi=2201&nttSn=1356610',
    ntsVat: 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7694',
    kasaHoliday: 'https://www.kasa.go.kr/prog/plcyBrf/brief/kor/sub01_01_04/view.do?plcyBrfNo=431',
    wetax: 'https://wetax.go.kr/tcp/loi/J030104M01.do',
    lawLocalBasic24: 'https://www.law.go.kr/LSW/lsLinkProc.do?joNo=002400&lsNm=%EC%A7%80%EB%B0%A9%EC%84%B8%EA%B8%B0%EB%B3%B8%EB%B2%95&mode=11',
    lawLocal79: 'https://www.law.go.kr/LSW/lsLinkProc.do?joNo=007900&lsNm=%EC%A7%80%EB%B0%A9%EC%84%B8%EB%B2%95&mode=11',
    lawLocal83: 'https://www.law.go.kr/LSW/lsLinkProc.do?joNo=008300&lsNm=%EC%A7%80%EB%B0%A9%EC%84%B8%EB%B2%95&mode=11',
    lawLocal95: 'https://www.law.go.kr/LSW/lsLinkProc.do?joNo=009500&lsNm=%EC%A7%80%EB%B0%A9%EC%84%B8%EB%B2%95&mode=11',
    lawLocal115: 'https://www.law.go.kr/LSW/lsLinkProc.do?joNo=011500&lsNm=%EC%A7%80%EB%B0%A9%EC%84%B8%EB%B2%95&mode=11',
    lawLocal128: 'https://www.law.go.kr/LSW/lsLinkProc.do?joNo=012800&lsNm=%EC%A7%80%EB%B0%A9%EC%84%B8%EB%B2%95&mode=11',
    lawIncomeBasic5: 'https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1031283871',
    lawHealth35: 'https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1031690941',
    lawEmployment: 'https://www.law.go.kr/LSW/lsRvsDocInfoR.do?lsiSeq=284441',
    npsIncomeReport: 'https://www.nps.or.kr/pnsinfo/databbs/getOHAF0279M1.do?menuId=MN24000998&tmpltDataSn=294',
    si4n: 'https://si4n.nhis.or.kr/popup/notiPopup.html',
    nhisWage: 'https://www.nhis.or.kr/nhis/minwon/wbhapa01000m01.do?articleNo=10946882&mode=view'
  };

  function src(label, url) { return { label: label, url: url }; }

  var events = [
    // ── 연말정산 (2026년 귀속, 2027년 진행) ─────────────────────────
    {
      id: 'ye-company-roster',
      category: '연말정산',
      title: '연말정산 일괄제공 근로자 명단 등록 마감',
      dateStart: '2027-01-14',
      dateEnd: '2027-01-14',
      month: 1,
      target: '일괄제공 서비스를 이용하는 회사 담당자',
      action: '홈택스에서 2027년 연말정산 대상 근로자 전체 명단을 등록하세요.',
      status: '공식 확정',
      sources: [src('국세청 보도참고자료 (2026.12.2.)', SOURCES.ntsBatch), src('국세청 연말정산 안내 (2026.12.16.)', SOURCES.ntsYearEnd)],
      note: '등록·수정 가능 기한이며 일용근로자는 제외됩니다.'
    },
    {
      id: 'ye-simplified-open',
      category: '연말정산',
      title: '연말정산 간소화 서비스 개통',
      dateStart: '2027-01-15',
      dateEnd: '2027-01-15',
      month: 1,
      target: '근로소득자·부양가족',
      action: '홈택스·손택스에서 공제자료 46종을 조회하고 내려받으세요.',
      status: '공식 확정',
      sources: [src('국세청 연말정산 안내 (2026.12.16.)', SOURCES.ntsYearEnd)],
      note: '국민성장펀드 납입액 등 공제자료 46종을 제공합니다.'
    },
    {
      id: 'ye-medical-center',
      category: '연말정산',
      title: '조회되지 않는 의료비 신고센터 운영',
      dateStart: '2027-01-15',
      dateEnd: '2027-01-17',
      month: 1,
      target: '간소화 자료에 의료비가 누락된 근로자',
      action: '3일간 국세청 의료비 신고센터에 누락·오류 의료비를 신고하세요.',
      status: '공식 확정',
      sources: [src('국세청 연말정산 안내 (2026.12.16.)', SOURCES.ntsYearEnd)],
      note: '1월 15일부터 17일까지 운영합니다.'
    },
    {
      id: 'ye-consent-deadline',
      category: '연말정산',
      title: '간소화자료 일괄제공 동의 마감',
      dateStart: '2027-01-19',
      dateEnd: '2027-01-19',
      month: 1,
      target: '회사 일괄제공을 이용하는 근로자·부양가족',
      action: '홈택스·손택스에서 일괄제공에 동의하세요. 부양가족 자료도 이날까지 동의해야 함께 전송됩니다.',
      status: '공식 확정',
      sources: [src('국세청 보도참고자료 (2026.12.2.)', SOURCES.ntsBatch), src('국세청 연말정산 안내 (2026.12.16.)', SOURCES.ntsYearEnd)],
      note: '동의 기간은 2026년 12월 1일부터 2027년 1월 19일까지입니다.'
    },
    {
      id: 'ye-data-provided',
      category: '연말정산',
      title: '일괄제공 자료 회사 제공 시작',
      dateStart: '2027-01-20',
      dateEnd: '2027-01-20',
      month: 1,
      target: '일괄제공 서비스를 이용하는 회사 담당자',
      action: '국세청이 간소화 자료를 회사에 제공합니다. 파일 생성이 오래 걸리면 1월 22일까지 늦어질 수 있습니다.',
      status: '공식 확정',
      sources: [src('국세청 보도참고자료 (2026.12.2.)', SOURCES.ntsBatch)],
      note: '세무대리인에게 위임한 경우 위임받은 대리인에게 제공됩니다.'
    },
    {
      id: 'ye-payment-statement',
      category: '연말정산',
      title: '근로·퇴직·연금계좌·사업·종교인소득 지급명세서 제출 마감',
      dateStart: '2027-03-10',
      dateEnd: '2027-03-10',
      month: 3,
      target: '원천징수의무자(회사·사업자)',
      action: '홈택스에서 2026년 귀속 소득별 지급명세서를 제출하세요.',
      status: '공식 확정',
      sources: [src('국세청 2027년 3월 세무일정', SOURCES.ntsMar), src('국세청 연말정산 안내 (2026.12.16.)', SOURCES.ntsYearEnd)],
      note: '이자·배당·연금·기타소득 지급명세서는 3월 2일이 기한입니다.'
    },
    {
      id: 'ye-refund-claim',
      category: '연말정산',
      title: '2026년 연말정산 환급신청 마감',
      dateStart: '2027-03-10',
      dateEnd: '2027-03-10',
      month: 3,
      target: '반기별 납부자 등 연말정산 환급신청 대상',
      action: '국세청 2027년 세무일정에 따른 연말정산 환급신청을 기한 내 마치세요.',
      status: '공식 확정',
      sources: [src('국세청 2027년 3월 세무일정', SOURCES.ntsMar)],
      note: '2026년 연말정산분 기준입니다.'
    },
    {
      id: 'ye-refund-payment',
      category: '연말정산',
      title: '연말정산 환급금 지급 법정 기한',
      dateStart: '2027-04-09',
      dateEnd: '2027-04-09',
      month: 4,
      target: '2026년 귀속 연말정산 환급 대상 근로자',
      action: '회사가 환급금을 지급해야 하는 법정 기한입니다. 미지급 시 회사에 확인하세요.',
      status: '공식 확정',
      sources: [src('국세청 연말정산 안내 (2026.12.16.)', SOURCES.ntsYearEnd)],
      note: '국세청이 안내한 2027년 연말정산 주요 일정 기준입니다.'
    },

    // ── 종합소득세 ──────────────────────────────────────────────
    {
      id: 'it-midpayment-installment-2026',
      category: '종합소득세',
      title: '2026년 귀속 소득세 중간예납분 분납',
      dateStart: '2027-02-01',
      dateEnd: '2027-02-01',
      month: 2,
      target: '2026년 중간예납 세액을 분납 신청한 사업자',
      action: '분납 신청한 중간예납 세액의 나머지를 기한 내 납부하세요.',
      status: '공식 확정',
      sources: [src('국세청 2027년 2월 세무일정', SOURCES.ntsFeb)],
      note: '2026년 1~6월분 중간예납분이며 1월 31일(일)에서 2월 1일(월)로 순연된 일정입니다.'
    },
    {
      id: 'it-final-return',
      category: '종합소득세',
      title: '2026년 귀속 종합소득세 확정신고·납부',
      dateStart: '2027-05-01',
      dateEnd: '2027-05-31',
      month: 5,
      target: '개인사업자·프리랜서·임대소득자 등 종합소득세 신고 대상',
      action: '홈택스·손택스에서 신고하고 납부하세요. 개인지방소득세는 위택스에서 별도 신고·납부합니다.',
      status: '공식 확정',
      sources: [src('국세청 2027년 5월 세무일정', SOURCES.ntsMay), src('국세기본법 제5조 기한의 특례', SOURCES.lawIncomeBasic5)],
      note: '신고기간은 5월 1일부터 5월 31일까지입니다.'
    },
    {
      id: 'it-honest-return',
      category: '종합소득세',
      title: '성실신고확인대상 사업자 종합소득세 확정신고·납부',
      dateStart: '2027-05-01',
      dateEnd: '2027-06-30',
      month: 6,
      target: '성실신고확인대상 개인사업자',
      action: '세무대리인의 성실신고확인서를 첨부해 6월 30일까지 신고·납부하세요.',
      status: '공식 확정',
      sources: [src('국세청 2027년 6월 세무일정', SOURCES.ntsJun)],
      note: '일반 종합소득세 신고기한보다 한 달 늦습니다.'
    },
    {
      id: 'it-installment-may',
      category: '종합소득세',
      title: '종합소득세 확정신고분 분납(5월 신고분)',
      dateStart: '2027-08-02',
      dateEnd: '2027-08-02',
      month: 8,
      target: '5월에 신고하며 분납을 신청한 납세자',
      action: '분납 신청한 세액을 기한 내 납부하세요.',
      status: '공식 확정',
      sources: [src('국세청 2027년 8월 세무일정', SOURCES.ntsAug)],
      note: '7월 31일(토)에서 8월 2일(월)로 순연된 일정입니다.'
    },
    {
      id: 'it-installment-honest',
      category: '종합소득세',
      title: '종합소득세 확정신고분 분납(성실신고확인서 제출자)',
      dateStart: '2027-08-31',
      dateEnd: '2027-08-31',
      month: 8,
      target: '성실신고확인서를 제출하고 분납을 신청한 사업자',
      action: '분납 신청한 세액을 8월 31일까지 납부하세요.',
      status: '공식 확정',
      sources: [src('국세청 2027년 8월 세무일정', SOURCES.ntsAug)],
      note: '성실신고확인대상자의 분납 기한입니다.'
    },
    {
      id: 'it-midpayment-2027',
      category: '종합소득세',
      title: '2027년 소득세 중간예납 납부·추계액 신고·납부',
      dateStart: '2027-11-30',
      dateEnd: '2027-11-30',
      month: 11,
      target: '종합소득세 신고 대상 개인사업자·프리랜서',
      action: '직전 연도 기준 고지분은 납부하고, 추계 신고 대상은 1~6월 실적을 신고·납부하세요.',
      status: '공식 확정',
      sources: [src('국세청 2027년 11월 세무일정', SOURCES.ntsNov)],
      note: '2027년 1월~6월분이 대상입니다.'
    },

    // ── 부가세 ─────────────────────────────────────────────────
    {
      id: 'vat-2026-q2',
      category: '부가세',
      title: '2026년 2기 부가가치세 확정신고·납부',
      dateStart: '2027-01-25',
      dateEnd: '2027-01-25',
      month: 1,
      target: '일반과세자(개인·법인)',
      action: '2026년 7~12월분 부가세를 확정신고하고 납부하세요. 법인은 10~12월분이 대상입니다.',
      status: '공식 확정',
      sources: [src('국세청 2027년 1월 세무일정', SOURCES.ntsJan), src('국세청 부가가치세 개요', SOURCES.ntsVat)],
      note: '과세기간 종료 후 25일 이내 신고·납부합니다.'
    },
    {
      id: 'vat-2026-simplified',
      category: '부가세',
      title: '간이과세자 2026년 연간 부가가치세 확정신고·납부',
      dateStart: '2027-01-25',
      dateEnd: '2027-01-25',
      month: 1,
      target: '간이과세자',
      action: '2026년 1~12월분 부가세를 신고·납부하세요.',
      status: '공식 확정',
      sources: [src('국세청 2027년 1월 세무일정', SOURCES.ntsJan), src('국세청 부가가치세 개요', SOURCES.ntsVat)],
      note: '7월 1일 기준 과세유형 전환자 등 예외 대상은 별도 기한을 확인하세요.'
    },
    {
      id: 'vat-2026-exempt-status',
      category: '부가세',
      title: '2026년 귀속 면세사업자 사업장 현황신고',
      dateStart: '2027-02-10',
      dateEnd: '2027-02-10',
      month: 2,
      target: '부가가치세 면세사업자',
      action: '홈택스에서 2026년 사업장 현황을 신고하세요.',
      status: '공식 확정',
      sources: [src('국세청 2027년 2월 세무일정', SOURCES.ntsFeb)],
      note: '면세사업자만 대상이며 일반과세자·간이과세자는 해당하지 않습니다.'
    },
    {
      id: 'vat-2027-q1-pre',
      category: '부가세',
      title: '2027년 1기 부가가치세 예정신고·납부',
      dateStart: '2027-04-26',
      dateEnd: '2027-04-26',
      month: 4,
      target: '법인사업자·예정신고 대상',
      action: '2027년 1~3월분 예정신고·납부를 하세요. 개인 일반과세자는 예정고지 고지서를 확인하세요.',
      status: '공식 확정',
      sources: [src('국세청 2027년 4월 세무일정', SOURCES.ntsApr), src('국세청 부가가치세 개요', SOURCES.ntsVat)],
      note: '4월 25일(일)에서 4월 26일(월)로 순연된 일정입니다.'
    },
    {
      id: 'vat-2027-q1-final',
      category: '부가세',
      title: '2027년 1기 부가가치세 확정신고·납부',
      dateStart: '2027-07-26',
      dateEnd: '2027-07-26',
      month: 7,
      target: '개인 일반과세자·법인사업자·신고 대상 간이과세자',
      action: '2027년 1~6월분 확정신고·납부를 하세요.',
      status: '공식 확정',
      sources: [src('국세청 2027년 7월 세무일정', SOURCES.ntsJul), src('국세청 부가가치세 개요', SOURCES.ntsVat)],
      note: '7월 25일(일)에서 7월 26일(월)로 순연된 일정입니다.'
    },
    {
      id: 'vat-2027-q2-pre',
      category: '부가세',
      title: '2027년 2기 부가가치세 예정신고·납부',
      dateStart: '2027-10-25',
      dateEnd: '2027-10-25',
      month: 10,
      target: '법인사업자·예정신고 대상',
      action: '2027년 7~9월분 예정신고·납부를 하세요. 개인 일반과세자는 예정고지 고지서를 확인하세요.',
      status: '공식 확정',
      sources: [src('국세청 2027년 10월 세무일정', SOURCES.ntsOct), src('국세청 부가가치세 개요', SOURCES.ntsVat)],
      note: '10월 25일은 월요일입니다.'
    },

    // ── 지방세 ─────────────────────────────────────────────────
    {
      id: 'local-car-annual-jan',
      category: '지방세',
      title: '자동차세 1월 연납 신고·납부',
      dateStart: '2027-01-16',
      dateEnd: '2027-02-01',
      month: 1,
      target: '자동차 소유자 중 연세액 일시납 희망자',
      action: '위택스·시군구에서 2027년 연세액을 한꺼번에 신고·납부하세요.',
      status: '매년 통례 참고',
      sources: [src('위택스 지방세 일정 안내', SOURCES.wetax), src('지방세법 제128조', SOURCES.lawLocal128), src('지방세기본법 제24조', SOURCES.lawLocalBasic24)],
      note: '법정 납기 1월 31일(일)이 다음 날 2월 1일(월)로 순연됩니다. 공제율·접수 방식은 지자체 안내를 확인하세요.'
    },
    {
      id: 'local-income-tax-final',
      category: '지방세',
      title: '개인지방소득세(종합소득세분) 확정신고·납부',
      dateStart: '2027-05-01',
      dateEnd: '2027-05-31',
      month: 5,
      target: '종합소득세 확정신고 대상 거주자',
      action: '홈택스 종합소득세 신고 후 위택스로 이어서 개인지방소득세를 별도 신고·납부하세요.',
      status: '매년 통례 참고',
      sources: [src('위택스 지방세 일정 안내', SOURCES.wetax), src('지방세법 제95조', SOURCES.lawLocal95)],
      note: '종합소득세 신고만으로 개인지방소득세 신고가 완료되는 것은 아닙니다.'
    },
    {
      id: 'local-income-tax-honest',
      category: '지방세',
      title: '성실신고확인대상자 개인지방소득세 확정신고·납부',
      dateStart: '2027-05-01',
      dateEnd: '2027-06-30',
      month: 6,
      target: '성실신고확인대상 개인사업자',
      action: '종합소득세 신고기한에 맞춰 개인지방소득세도 신고·납부하세요.',
      status: '매년 통례 참고',
      sources: [src('위택스 지방세 일정 안내', SOURCES.wetax), src('지방세법 제95조', SOURCES.lawLocal95)],
      note: '지자체별 신고 안내를 함께 확인하세요.'
    },
    {
      id: 'local-car-1st',
      category: '지방세',
      title: '자동차세 1기분 납부',
      dateStart: '2027-06-16',
      dateEnd: '2027-06-30',
      month: 6,
      target: '6월 1일 기준 자동차 소유자',
      action: '지자체 고지서로 1기분 자동차세를 납부하세요.',
      status: '매년 통례 참고',
      sources: [src('위택스 지방세 일정 안내', SOURCES.wetax), src('지방세법 제128조', SOURCES.lawLocal128)],
      note: '연세액이 10만 원 이하이면 1기분에 전액 부과될 수 있습니다.'
    },
    {
      id: 'local-property-1st',
      category: '지방세',
      title: '재산세 1기분(주택 1/2·건축물·항공기·선박) 납부',
      dateStart: '2027-07-16',
      dateEnd: '2027-08-02',
      month: 7,
      target: '6월 1일 기준 주택·건축물·항공기·선박 소유자',
      action: '지자체 고지서로 1기분 재산세를 납부하세요.',
      status: '매년 통례 참고',
      sources: [src('위택스 지방세 일정 안내', SOURCES.wetax), src('지방세법 제115조', SOURCES.lawLocal115), src('지방세기본법 제24조', SOURCES.lawLocalBasic24)],
      note: '법정 납기 7월 31일(토)이 8월 2일(월)로 순연됩니다. 주택 세액이 20만 원 이하면 조례에 따라 7월에 일괄 부과될 수 있습니다.'
    },
    {
      id: 'local-resident-business',
      category: '지방세',
      title: '주민세 사업소분 신고·납부',
      dateStart: '2027-08-01',
      dateEnd: '2027-08-31',
      month: 8,
      target: '7월 1일 기준 사업소를 둔 개인·법인 사업자',
      action: '위택스·지자체에서 사업소분 주민세를 신고·납부하세요.',
      status: '매년 통례 참고',
      sources: [src('위택스 지방세 일정 안내', SOURCES.wetax), src('지방세법 제83조', SOURCES.lawLocal83)],
      note: '지자체가 보낸 납부서대로 기한 안에 내면 신고한 것으로 봅니다.'
    },
    {
      id: 'local-resident-individual',
      category: '지방세',
      title: '주민세 개인분 납부',
      dateStart: '2027-08-16',
      dateEnd: '2027-08-31',
      month: 8,
      target: '7월 1일 기준 지자체에 주소를 둔 개인(세대주 등)',
      action: '지자체 고지서로 주민세를 납부하세요.',
      status: '매년 통례 참고',
      sources: [src('위택스 지방세 일정 안내', SOURCES.wetax), src('지방세법 제79조', SOURCES.lawLocal79)],
      note: '지방교육세가 함께 부과됩니다.'
    },
    {
      id: 'local-property-2nd',
      category: '지방세',
      title: '재산세 2기분(주택 1/2·토지) 납부',
      dateStart: '2027-09-16',
      dateEnd: '2027-09-30',
      month: 9,
      target: '6월 1일 기준 주택·토지 소유자',
      action: '지자체 고지서로 2기분 재산세를 납부하세요.',
      status: '매년 통례 참고',
      sources: [src('위택스 지방세 일정 안내', SOURCES.wetax), src('지방세법 제115조', SOURCES.lawLocal115)],
      note: '주택은 연세액의 나머지 1/2, 토지는 전액을 납부합니다.'
    },
    {
      id: 'local-car-2nd',
      category: '지방세',
      title: '자동차세 2기분 납부',
      dateStart: '2027-12-16',
      dateEnd: '2027-12-31',
      month: 12,
      target: '12월 1일 기준 자동차 소유자',
      action: '지자체 고지서로 2기분 자동차세를 납부하세요.',
      status: '매년 통례 참고',
      sources: [src('위택스 지방세 일정 안내', SOURCES.wetax), src('지방세법 제128조', SOURCES.lawLocal128)],
      note: '1월에 연납했거나 1기분에 전액 낸 경우에는 다시 부과되지 않습니다.'
    },

    // ── 사회보험 (매월 4대보험료 + 연간 신고) ─────────────────────
    {
      id: 'si-employer-wage-report',
      category: '사회보험',
      title: '고용·산재보험 보수총액 신고',
      dateStart: '2027-03-15',
      dateEnd: '2027-03-15',
      month: 3,
      target: '근로자를 둔 사업주(건설·벌목업 등 별도 제외)',
      action: '근로복지공단 토탈서비스에서 2026년 근로자별 보수총액을 신고하세요.',
      status: '공식 확정',
      sources: [src('고용보험 및 산재보험의 보험료징수 등에 관한 법률 부칙 제2조', SOURCES.lawEmployment)],
      note: '2027년부터 월별 신고로 전환되지만 2026년분은 3월 15일까지 연간 신고합니다.'
    },
    {
      id: 'si-health-wage-report',
      category: '사회보험',
      title: '직장가입자 건강보험 보수총액 통보',
      dateStart: '2027-03-31',
      dateEnd: '2027-03-31',
      month: 3,
      target: '직원을 둔 사업장',
      action: '2026년 보수총액과 근무월수를 공단에 통보하세요. 근로소득 간이지급명세서 제출로 갈음될 수 있습니다.',
      status: '공식 확정',
      sources: [src('국민건강보험법 시행령 제35조', SOURCES.lawHealth35), src('국민건강보험 보수총액 신고 안내', SOURCES.nhisWage)],
      note: '2026년 10월 시행령 개정으로 통보 기한이 3월 31일로 변경되었습니다.'
    },
    {
      id: 'si-nps-income-report',
      category: '사회보험',
      title: '국민연금 소득총액 신고',
      dateStart: '2027-05-31',
      dateEnd: '2027-05-31',
      month: 5,
      target: '개인사업장 사용자 등 소득총액 신고 대상',
      action: '2026년 근로자별 소득총액과 근무일수를 국민연금공단에 신고하세요.',
      status: '공식 확정',
      sources: [src('국민연금공단 소득총액신고서 안내', SOURCES.npsIncomeReport)],
      note: '국세청에 근로소득 지급명세서를 제출한 근로자는 별도 신고가 필요하지 않을 수 있습니다.'
    }
  ];

  // 매월 10일 사업장 4대보험료 납부 — 2027년 공휴일·주말순연 반영
  var monthlyInsurance = [
    ['01', '2027-01-11', '2026년 12월분', '10일이 일요일이어서 1월 11일(월)로 순연됩니다.'],
    ['02', '2027-02-10', '2027년 1월분', ''],
    ['03', '2027-03-10', '2027년 2월분', ''],
    ['04', '2027-04-12', '2027년 3월분', '10일이 토요일이어서 4월 12일(월)로 순연됩니다.'],
    ['05', '2027-05-10', '2027년 4월분', ''],
    ['06', '2027-06-10', '2027년 5월분', ''],
    ['07', '2027-07-12', '2027년 6월분', '10일이 토요일이어서 7월 12일(월)로 순연됩니다.'],
    ['08', '2027-08-10', '2027년 7월분', ''],
    ['09', '2027-09-10', '2027년 8월분', ''],
    ['10', '2027-10-12', '2027년 9월분', '10일이 일요일이고 11일이 대체공휴일이어서 10월 12일(화)로 순연됩니다.'],
    ['11', '2027-11-10', '2027년 10월분', ''],
    ['12', '2027-12-10', '2027년 11월분', '']
  ];

  monthlyInsurance.forEach(function (row) {
    var mm = row[0];
    events.push({
      id: 'si-monthly-' + mm,
      category: '사회보험',
      title: '사업장 4대보험료 납부',
      dateStart: row[1],
      dateEnd: row[1],
      month: parseInt(mm, 10),
      target: '직원을 둔 사업장',
      action: row[2] + ' 국민연금·건강보험·고용보험·산재보험료를 통합고지서로 납부하세요.',
      status: '매년 통례 참고',
      sources: [src('사회보험통합징수포털 납부 안내', SOURCES.si4n)],
      note: row[3] || '매월 10일이 납부기한이며, 토요일·공휴일이면 다음 영업일까지 납부합니다.'
    });
  });

  // ── 공휴일 (2027년 월력요항, 24일) ─────────────────────────────
  var holidays = [
    ['2027-01-01', '신정', '공휴일'],
    ['2027-02-06', '설날 연휴', '공휴일'],
    ['2027-02-07', '설날', '공휴일'],
    ['2027-02-08', '설날 연휴', '공휴일'],
    ['2027-02-09', '대체공휴일 (설날)', '대체공휴일'],
    ['2027-03-01', '삼일절', '공휴일'],
    ['2027-05-01', '노동절', '공휴일'],
    ['2027-05-03', '대체공휴일 (노동절)', '대체공휴일'],
    ['2027-05-05', '어린이날', '공휴일'],
    ['2027-05-13', '부처님오신날', '공휴일'],
    ['2027-06-06', '현충일', '공휴일'],
    ['2027-07-17', '제헌절', '공휴일'],
    ['2027-07-19', '대체공휴일 (제헌절)', '대체공휴일'],
    ['2027-08-15', '광복절', '공휴일'],
    ['2027-08-16', '대체공휴일 (광복절)', '대체공휴일'],
    ['2027-09-14', '추석 연휴', '공휴일'],
    ['2027-09-15', '추석', '공휴일'],
    ['2027-09-16', '추석 연휴', '공휴일'],
    ['2027-10-03', '개천절', '공휴일'],
    ['2027-10-04', '대체공휴일 (개천절)', '대체공휴일'],
    ['2027-10-09', '한글날', '공휴일'],
    ['2027-10-11', '대체공휴일 (한글날)', '대체공휴일'],
    ['2027-12-25', '기독탄신일', '공휴일'],
    ['2027-12-27', '대체공휴일 (기독탄신일)', '대체공휴일']
  ];

  holidays.forEach(function (h, idx) {
    var date = h[0];
    var kind = h[2];
    events.push({
      id: 'holiday-' + String(idx + 1).padStart(2, '0'),
      category: '공휴일',
      title: h[1],
      dateStart: date,
      dateEnd: date,
      month: parseInt(date.slice(5, 7), 10),
      target: '관공서·은행·학교 이용자',
      action: kind + '입니다. 관공서·금융기관 휴무와 세무 기한을 확인하세요.',
      status: '공식 확정',
      sources: [src('우주항공청 「2027년 월력요항」 보도자료 (2026.6.29.)', SOURCES.kasaHoliday)],
      note: '2027년 월력요항 기준이며 임시공휴일은 반영하지 않았습니다.'
    });
  });

  return {
    year: 2027,
    updatedAt: '2026-12-21',
    updatedLabel: '2026년 12월 21일 확인',
    generatedAt: '20261221T120000Z',
    canonical: 'https://tlschs10038.github.io/kr-deadlines-2027/',
    siteName: 'KR Deadlines 2027',
    categories: ['연말정산', '종합소득세', '부가세', '지방세', '사회보험', '공휴일'],
    disclaimer: '참고용이며 최종 기한은 국세청·지자체 공고 기준입니다.',
    sources: SOURCES,
    events: events
  };
});
