/* SnorrFox – Begehungsscheine / Dauerjagd: Liste, Detail, Anfrage – und die Vorschau auf der Startseite */
(function () {
  if (!RR.PERMITS) return;
  var U = RR.util, el = U.el;
  var lang = U.getLang();
  var T = function (k, v) { return U.t(lang, k, v); };
  var L = function (p) { return p[lang] || p.de; };
  var nf = function () { return new Intl.NumberFormat(lang === 'en' ? 'en-GB' : 'de-DE'); };
  var list = document.getElementById('permitList');
  var teaserBox = document.getElementById('permitTeasers');

  function slotsText(p) { return !p.slots ? T('pmNoSlots') : p.slots === 1 ? T('pmSlots1') : T('pmSlots', { n: p.slots }); }

  function card(p, onOpen) {
    var t = L(p), href = 'dauerjagd.html?lang=' + lang + '#' + p.id;
    var click = onOpen ? function (e) { e.preventDefault(); onOpen(p.id); } : null;
    return el('article', { class: 'offer reveal' },
      el('div', { class: 'media' }, U.photo(p.img, t.alt, '(max-width: 700px) 100vw, 300px')),
      el('div', { class: 'offer-body' },
        el('span', { class: 'where' }, RR.flag(p.land, 18), U.term(lang, p.land) + ' · ' + p.region),
        el('h3', null, el('a', { class: 'offer-link', href: href, onclick: click }, t.title)),
        el('span', { class: 'meta' }, el('span', { class: 'pm-kind' }, T('pmKicker')), ' · ' + T('pmArea', { n: nf().format(p.ha) }) + ' · ' + T('pmStands', { n: p.stands }) + ' · ' + t.term),
        el('div', { class: 'chip-list' }, p.wild.map(function (w) { return el('span', { class: 'chip species-chip' }, RR.icon(w), U.term(lang, w)); })),
        el('div', { class: 'flags' },
          p.slots ? el('span', { class: 'flag-ok' }, '● ' + slotsText(p)) : el('span', { class: 'flag-req' }, '● ' + slotsText(p)),
          el('span', null, '✓ ' + t.travel))),
      el('div', { class: 'offer-price' },
        el('div', { style: 'display:flex;flex-direction:column;gap:2px' },
          el('span', { class: 'price-lbl' }, T('pmFee')),
          el('span', { class: 'price-big' }, U.eur(p.fee)),
          el('span', { class: 'price-lbl' }, T('pmPerYear'))),
        el('a', { class: 'btn', href: href, onclick: click }, T('pmDetails'))));
  }

  /* ---------- Startseite: drei Begehungsscheine als Vorschau ---------- */
  function teasers() {
    U.replace(teaserBox, RR.PERMITS.slice(0, 3).map(function (p) { return card(p, null); }));
    if (RR.motion) RR.motion.scan(teaserBox);
  }
  if (teaserBox && !list) {
    teasers();
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.addEventListener('click', function () { lang = b.dataset.lang; teasers(); });
    });
    return;
  }
  if (!list) return;

  /* ---------- Seite dauerjagd.html ---------- */
  var form = document.getElementById('pmFilter');
  var dlg = document.getElementById('permit'), dlgBody = document.getElementById('permitBody');
  var enq = document.getElementById('enquiry');
  var current = null;

  function icons() {
    document.querySelectorAll('[data-icon]').forEach(function (n) {
      if (n.querySelector('svg')) return;
      var i = RR.icon(n.getAttribute('data-icon'), +n.getAttribute('data-icon-size') || 22);
      if (i) n.insertBefore(i, n.firstChild);
    });
  }

  function fillFilters() {
    var keep = { land: form.land.value, wild: form.wild.value, fee: form.fee.value };
    var lands = [], wilds = [];
    RR.PERMITS.forEach(function (p) {
      if (lands.indexOf(p.land) < 0) lands.push(p.land);
      p.wild.forEach(function (w) { if (wilds.indexOf(w) < 0) wilds.push(w); });
    });
    U.replace(form.land, el('option', { value: '' }, T('pmAllCountries')), lands.map(function (l) { return el('option', { value: l }, U.term(lang, l)); }));
    U.replace(form.wild, el('option', { value: '' }, T('pmAllSpecies')), wilds.map(function (w) { return el('option', { value: w }, U.term(lang, w)); }));
    U.replace(form.fee, [['', T('pmAnyFee')], ['1500', U.eur(1500)], ['2500', U.eur(2500)], ['4000', U.eur(4000)]].map(function (o) { return el('option', { value: o[0] }, o[1]); }));
    form.land.value = keep.land; form.wild.value = keep.wild; form.fee.value = keep.fee;
  }

  function filtered() {
    return RR.PERMITS.filter(function (p) {
      return (!form.land.value || p.land === form.land.value) &&
        (!form.wild.value || p.wild.indexOf(form.wild.value) > -1) &&
        (!form.fee.value || p.fee <= Number(form.fee.value));
    });
  }

  function renderList() {
    var res = filtered();
    document.getElementById('pmCount').textContent = res.length === 1 ? T('pmFound1') : T('pmFoundN', { n: res.length });
    U.replace(list, res.length ? res.map(function (p) { return card(p, open); }) :
      el('div', { class: 'empty' }, el('p', null, el('strong', null, T('pmEmpty'))),
        el('button', { type: 'button', class: 'btn outline', onclick: function () { form.reset(); setTimeout(renderList, 0); } }, T('reset'))));
    if (RR.motion) RR.motion.scan(list);
  }

  function block(title, items) {
    return el('div', { class: 'pm-block' }, el('h3', null, title), el('ul', null, items.map(function (i) { return el('li', null, i); })));
  }
  function fact(k, v) { return el('div', { class: 'pm-fact' }, el('span', null, T(k)), el('strong', null, v)); }

  function open(id, fromHash) {
    var p = RR.PERMITS.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    current = p;
    var t = L(p);
    U.replace(dlgBody,
      el('div', { class: 'art-hero' }, U.photo(p.img, t.alt, '(max-width: 900px) 100vw, 860px', { loading: 'eager' }),
        el('button', { type: 'button', class: 'art-close', 'aria-label': T('close'), onclick: close }, '×')),
      el('div', { class: 'art-inner' },
        el('div', { class: 'art-top' }, el('span', { class: 'pm-kind' }, T('pmKicker')),
          el('span', { class: 'news-meta' }, RR.flag(p.land, 16), ' ' + U.term(lang, p.land) + ' · ' + p.region)),
        el('h2', null, t.title),
        el('p', { class: 'art-teaser' }, t.text),
        el('div', { class: 'chip-list' }, el('span', { class: 'chip strong species-chip' }, RR.icon(p.art, 18), U.term(lang, p.art)),
          p.wild.map(function (w) { return el('span', { class: 'chip species-chip' }, RR.icon(w), U.term(lang, w)); })),
        el('div', { class: 'pm-facts' },
          fact('pmFee', U.eur(p.fee) + ' / ' + T('pmYear')),
          fact('pmTerm', t.term),
          fact('mapArea', 'ca. ' + nf().format(p.ha) + ' ha'),
          fact('pmTravel', t.travel)),
        block(T('pmAbschuss'), t.abschuss),
        block(T('pmCosts'), t.costs),
        el('div', { class: 'pm-block' }, el('h3', null, T('pmWildbret')), el('p', null, t.wildbret)),
        block(T('pmDuties'), t.duties),
        block(T('pmNeeds'), t.needs),
        el('p', { class: 'art-note' }, T('pmNote')),
        el('div', { class: 'pm-actions' },
          el('span', { class: p.slots ? 'flag-ok' : 'flag-req' }, '● ' + slotsText(p)),
          el('button', { type: 'button', class: 'btn', onclick: openEnquiry }, T('pmEnquire')))));
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }
    dlg.scrollTop = 0;
    if (!fromHash && location.hash !== '#' + id) history.pushState(null, '', '#' + id);
  }
  function close() { if (dlg.open) dlg.close(); }
  dlg.addEventListener('close', function () { if (location.hash) history.pushState(null, '', location.pathname + location.search); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
  window.addEventListener('popstate', function () {
    var id = location.hash.slice(1);
    if (id) open(id, true); else close();
  });

  /* ---------- Anfrage: E-Mail-Programm + Eintrag für das Monitoring ---------- */
  function openEnquiry() { if (enq.showModal) enq.showModal(); else enq.setAttribute('open', ''); }
  document.getElementById('enq-cancel').addEventListener('click', function () { enq.close(); });
  document.getElementById('enq-form').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!current) return;
    var f = e.target, t = L(current);
    var b = RR.bookings ? RR.bookings.create({
      kind: 'permit', offerId: current.id, title: current.de.title, land: current.land, region: current.region,
      partner: (RR.PARTNER_CONTACTS || {})[current.id] || null,
      hunter: { name: f.name.value, email: f.email.value, phone: f.phone.value },
      h: 1, g: 0, dateLabel: current.de.term, arrive: '', depart: '',
      items: ['Jahresbeitrag: ' + U.eur(current.fee), 'Jagdschein seit: ' + (f.since.value || '–')],
      fix: current.fee, msg: f.msg.value
    }) : null;
    var lines = [
      b ? T('bookingRef') + ': ' + b.id : '',
      t.title + ' (' + U.term(lang, current.land) + ', ' + current.region + ')',
      T('pmFee') + ': ' + U.eur(current.fee) + ' ' + T('pmPerYear'),
      '', f.name.value, f.email.value, f.phone.value,
      T('pmLicense') + ': ' + (f.since.value || '–'),
      '', f.msg.value
    ];
    location.href = 'mailto:' + RR.CONFIG.contactEmail +
      '?subject=' + encodeURIComponent(T('pmMailSubject', { t: t.title }) + (b ? ' [' + b.id + ']' : '')) +
      '&body=' + encodeURIComponent(lines.join('\n'));
    enq.close();
  });

  function setLang(l) {
    lang = l;
    U.applyStatic(lang, setLang);
    document.title = T('pmTitle');
    fillFilters();
    renderList();
    icons();
    if (dlg.open && current) open(current.id, true);
  }
  form.addEventListener('change', renderList);
  form.addEventListener('reset', function () { setTimeout(renderList, 0); });
  setLang(lang);
  if (location.hash) open(location.hash.slice(1), true);
})();
