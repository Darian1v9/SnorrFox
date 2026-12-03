/* Startseite: „SnorrFox in Zahlen“ – nur echte Zahlen mit Stand und Herkunft (Regeln in trust-data.js) */
(function () {
  var C = RR.TRUST;
  if (C && C.goatcounter) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.setAttribute('data-goatcounter', 'https://' + C.goatcounter + '.goatcounter.com/count');
    document.head.appendChild(s);
  }
  var box = document.getElementById('trust');
  if (!box || !C || !C.enabled) return;
  var U = RR.util, el = U.el;

  /* Nie aufrunden: 4.380 → 4.300+, 126 → 120+ */
  function floorNice(n) { return n >= 1000 ? Math.floor(n / 100) * 100 : n >= 100 ? Math.floor(n / 10) * 10 : n; }

  function render(lang) {
    var T = function (k, v) { return U.t(lang, k, v); };
    var nf = new Intl.NumberFormat(lang === 'en' ? 'en-GB' : 'de-DE', { maximumFractionDigits: 1 });
    var m = C.min || {}, items = [];
    var stat = function (num, label, src) {
      return el('div', { class: 'stat' },
        el('span', { class: 'stat-num' }, num),
        el('span', { class: 'stat-label' }, label),
        src && el('span', { class: 'stat-src' }, src));
    };
    var floored = function (n) { var f = floorNice(n); return nf.format(f) + (f < n ? '+' : ''); };

    if (C.visitors30d && C.visitors30d >= (m.visitors30d || 0)) items.push(stat(floored(C.visitors30d), T('trVisitors'), T('trSrcVisitors')));
    if (C.bookings && C.bookings >= (m.bookings || 0)) items.push(stat(floored(C.bookings), T('trBookings'), T('trSrcBookings')));
    var r = C.reviews || {};
    if (r.count && r.count >= (m.reviews || 0)) {
      items.push(stat(nf.format(r.avg) + ' / 5', T('trRating', { n: r.count }), T('trSrcReviews')));
      if (r.recommendPct != null) items.push(stat(r.recommendPct + ' %', T('trRecommend'), T('trRecSrc', { n: r.count })));
    }
    if (!items.length) { box.hidden = true; return; }
    box.hidden = false;
    var d = new Date(C.asOf + 'T12:00:00').toLocaleDateString(lang === 'en' ? 'en-GB' : 'de-DE');
    U.replace(box,
      el('div', { class: 'trust-head' }, el('h2', { id: 'h-trust' }, T('trTitle')), C.sample && el('span', { class: 'trust-sample' }, T('trSample'))),
      el('div', { class: 'stats trust-stats' }, items),
      el('p', { class: 'trust-note' }, T('trAsOf', { d: d })));
  }

  render(U.getLang());
  document.querySelectorAll('.lang-switch button').forEach(function (b) {
    b.addEventListener('click', function () { render(b.dataset.lang); });
  });
})();
