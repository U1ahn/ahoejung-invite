/* 초대장 집계 — 무료 카운터(abacus, 가입 없음). 개인정보는 보내지 않고 숫자만 셉니다.
   키: 항목(전체) + 항목-YYYYMMDD(한국 날짜). 테스트는 ?statns=test 로 별도 칸에. */
(function () {
  var q = new URLSearchParams(location.search);
  var NS = q.get('statns') === 'test' ? 'ahoejung-inv1211-test' : 'ahoejung-inv1211';
  var BASE = 'https://abacus.jasoncameron.dev/hit/' + NS + '/';
  function day() {
    var d = new Date(Date.now() + 9 * 3600e3);
    return d.toISOString().slice(0, 10).replace(/-/g, '');
  }
  function hit(k) {
    [k, k + '-' + day()].forEach(function (key) {
      try { fetch(BASE + key, { mode: 'cors', keepalive: true, cache: 'no-store' }).catch(function () {}); } catch (e) {}
    });
  }
  window.ahoeStat = hit;
  var page = document.documentElement.getAttribute('data-stat-page') || 'visit';
  hit(page);
  if (page === 'visit') {
    if (q.get('src') === 'kakao') hit('visit_kakao');
    try {
      if (!localStorage.getItem('ahoe_uv')) { localStorage.setItem('ahoe_uv', '1'); hit('visitor'); }
    } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a,button');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (a.id === 'kakaoShare') hit('share_kakao');
    else if (h.indexOf('catchtable') > -1) hit('reserve');
    else if (a.id === 'mapBtn') hit('map');
    else if (h.indexOf('tel:') === 0) hit('tel');
    else if (h.indexOf('sms:') === 0) hit('sms');
  }, true);
})();
