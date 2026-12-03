/* SnorrFox – Admin-Ansicht (PROTOTYP): Wo steht welche Buchung, was ist zu tun, welche Provision ist fällig? */
(function () {
  var U = RR.util, el = U.el, B = RR.bookings, C = RR.commission;
  var DAY = 864e5;
  var WHO = { jaeger: 'Jäger', admin: 'SnorrFox', revier: 'Revier', system: 'System' };
  var COLS = ['anfrage', 'weitergeleitet', 'bestaetigt', 'anreise', 'angekommen', 'abgeschlossen', 'bewertet'];
  var view = { kind: 'all', q: '', closed: false };
  var dlg = document.getElementById('admDlg'), body = document.getElementById('admDlgBody');

  function today() { return new Date().toISOString().slice(0, 10); }
  function addDays(iso, n) { var d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
  function daysSince(iso) { return Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / DAY)); }
  function lastAt(b) { var h = b.history[b.history.length - 1]; return h ? h.at : b.created; }
  function fmtDate(iso) { return iso ? new Date(iso + 'T12:00:00').toLocaleDateString('de-DE') : '–'; }
  function fmtTime(iso) { return new Date(iso).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }); }
  function st(s, kind) { return RR.statusText(s, kind, 'de'); }
  function people(b) { return b.kind === 'permit' ? '1 Jäger' : b.h + ' Jäger' + (b.g ? ' + ' + b.g + ' Begl.' : ''); }
  function kindName(b) { return b.kind === 'permit' ? 'Begehungsschein' : 'Jagdreise'; }
  function pct(r) { return Math.round(r * 100) + ' %'; }

  /* ---------- Was ist überfällig? ---------- */
  function warn(b) {
    var ph = B.phase(b), n = daysSince(lastAt(b)), t = today(), c = C.forBooking(b);
    if (ph === 'anfrage' && n >= 1) return 'Seit ' + n + (n === 1 ? ' Tag' : ' Tagen') + ' nicht an das Revier weitergeleitet';
    if (ph === 'weitergeleitet' && n >= 3) return 'Revier hat seit ' + n + ' Tagen nicht reagiert – nachhaken';
    if (ph === 'anreise' && b.arrive && t > addDays(b.arrive, 1)) return 'Ankunft vom Revier noch nicht gemeldet';
    if (ph === 'angekommen' && b.depart && t > addDays(b.depart, 3)) return 'Abschluss vom Revier noch nicht gemeldet';
    if (c.due && !c.paid && n > 30) return 'Provision seit ' + n + ' Tagen offen';
    return '';
  }

  function visible() {
    var q = view.q.trim().toLowerCase();
    return B.all().filter(function (b) {
      if (view.kind !== 'all' && b.kind !== view.kind) return false;
      if (!view.closed && (b.status === 'storniert' || b.status === 'abgelehnt')) return false;
      if (q) {
        var hay = [b.id, b.title, b.region, b.hunter && b.hunter.name, b.partner && b.partner.name].join(' ').toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });
  }

  /* ---------- Kennzahlen ---------- */
  function kpis(list) {
    var open = 0, upcoming = 0, travel = 0, done = 0, due = 0, expected = 0;
    list.forEach(function (b) {
      var ph = B.phase(b), c = C.forBooking(b);
      if (ph === 'anfrage' || ph === 'weitergeleitet') open++;
      if (ph === 'bestaetigt' && b.kind === 'trip') upcoming++;
      if (ph === 'anreise' || ph === 'angekommen') travel++;
      if (ph === 'abgeschlossen' || ph === 'bewertet' || (b.kind === 'permit' && ph === 'bestaetigt')) done++;
      if (c.cancelled) return;
      if (c.due && !c.paid) due += c.amount;
      else if (!c.due && (ph === 'bestaetigt' || ph === 'anreise' || ph === 'angekommen')) expected += c.amount;
    });
    var k = function (v, l, cls) { return el('div', { class: 'adm-kpi' + (cls ? ' ' + cls : '') }, el('strong', null, String(v)), el('span', null, l)); };
    U.replace(document.getElementById('admKpis'),
      k(open, 'Offene Anfragen'),
      k(upcoming, 'Bestätigt, Reise steht bevor'),
      k(travel, 'Gerade unterwegs oder im Revier'),
      k(done, 'Abgeschlossen / Vertrag'),
      k(U.eur(due), 'Provision fällig, nicht bezahlt', 'hot'),
      k(U.eur(expected), 'Provision erwartet (bestätigt)'));
  }

  /* ---------- Handlungsbedarf ---------- */
  function todo(list) {
    var items = list.map(function (b) { return { b: b, w: warn(b) }; }).filter(function (x) { return x.w; });
    U.replace(document.getElementById('admTodo'),
      el('h2', null, items.length ? 'Handlungsbedarf (' + items.length + ')' : 'Handlungsbedarf'),
      items.length ? el('ul', { class: 'adm-todo' }, items.map(function (x) {
        return el('li', null,
          el('button', { type: 'button', class: 'link-btn adm-id', onclick: function () { open(x.b.id); } }, x.b.id),
          ' · ' + x.b.title + ' · ' + (x.b.hunter ? x.b.hunter.name : '') + ' – ',
          el('span', { class: 'adm-warn' }, x.w));
      })) : el('p', { class: 'adm-ok' }, '✓ Gerade ist nichts überfällig.'));
  }

  /* ---------- Spalten je Stand ---------- */
  function cardFor(b) {
    var c = C.forBooking(b), w = warn(b);
    var money = c.cancelled ? 'keine Provision' : 'Provision ' + U.eur(c.amount) + (c.due ? (c.paid ? ' · bezahlt' : ' · fällig') : '');
    return el('button', { type: 'button', class: 'adm-card' + (w ? ' late' : ''), onclick: function () { open(b.id); } },
      el('span', { class: 'adm-card-top' }, el('span', { class: 'adm-id' }, b.id), el('span', { class: 'adm-kind ' + b.kind }, kindName(b))),
      el('strong', null, b.title),
      el('span', null, (b.hunter ? b.hunter.name : '–') + ' · ' + people(b)),
      b.dateLabel && el('span', { class: 'adm-muted' }, b.dateLabel),
      el('span', { class: 'adm-card-foot' + (c.due && !c.paid ? ' due' : '') }, money),
      w && el('span', { class: 'adm-warn' }, '⚠ ' + w));
  }
  function board(list) {
    var cols = COLS.slice();
    if (view.closed) cols.push('closed');
    U.replace(document.getElementById('admBoard'), cols.map(function (s) {
      var items = list.filter(function (b) {
        var ph = B.phase(b);
        return s === 'closed' ? (ph === 'storniert' || ph === 'abgelehnt') : ph === s;
      });
      return el('section', { class: 'adm-col' },
        el('h3', null, el('span', null, s === 'closed' ? 'Storniert / abgesagt' : st(s)), el('em', null, String(items.length))),
        items.map(cardFor));
    }));
  }

  /* ---------- Detail einer Buchung ---------- */
  function info(label, value) { return el('div', { class: 'adm-info' }, el('span', null, label), el('strong', null, value || '–')); }

  function forward(b) {
    var link = B.partnerLink(b);
    var lines = [
      'Hallo' + (b.partner ? ' ' + b.partner.name : '') + ',', '',
      'über SnorrFox ist eine Anfrage für euer Angebot eingegangen:', '',
      'Buchungsnummer: ' + b.id,
      'Angebot: ' + b.title,
      'Termin: ' + (b.dateLabel || '–'),
      'Personen: ' + people(b), ''
    ].concat(b.items || []).concat([
      '', 'Jäger: ' + (b.hunter ? [b.hunter.name, b.hunter.email, b.hunter.phone].filter(Boolean).join(', ') : '–'),
      b.msg ? 'Nachricht: ' + b.msg : '', '',
      'Bitte bestätigt oder sagt ab – mit einem Klick über diesen Link:', link, '',
      'Über denselben Link meldet ihr später auch Ankunft und Abschluss der Jagd.',
      'English: please confirm or decline via the link above. The page is available in English.', '',
      'Viele Grüße', 'SnorrFox'
    ]);
    location.href = 'mailto:' + (b.partner ? b.partner.email : '') +
      '?subject=' + encodeURIComponent('SnorrFox-Anfrage ' + b.id + ': ' + b.title) +
      '&body=' + encodeURIComponent(lines.join('\n'));
    B.setStatus(b.id, 'weitergeleitet', 'admin', 'per E-Mail an ' + (b.partner ? b.partner.email : 'Revier'));
    refresh(b.id);
  }

  function copy(text, btn) {
    var done = function () { var t = btn.textContent; btn.textContent = 'Kopiert ✓'; setTimeout(function () { btn.textContent = t; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () { window.prompt('Link kopieren:', text); });
    else window.prompt('Link kopieren:', text);
  }

  function open(id) {
    var b = B.get(id);
    if (!b) return;
    var c = C.forBooking(b), ph = B.phase(b), steps = RR.STEPS[b.kind] || RR.STEPS.trip;
    var dead = ph === 'storniert' || ph === 'abgelehnt';
    var reached = steps.indexOf(ph);
    var hist = {};
    b.history.forEach(function (h) { hist[h.s] = h; });
    var link = B.partnerLink(b);

    var sel = el('select', { id: 'admSet', 'aria-label': 'Neuer Status' },
      steps.concat(['storniert', 'abgelehnt']).map(function (s) { return el('option', { value: s }, st(s, b.kind)); }));
    sel.value = b.status;
    var note = el('input', { type: 'text', placeholder: 'Notiz (optional)', 'aria-label': 'Notiz' });

    U.replace(body,
      el('div', { class: 'adm-dlg-head' },
        el('div', null,
          el('span', { class: 'adm-id' }, b.id + ' · ' + kindName(b)),
          el('h2', null, b.title),
          el('p', { class: 'adm-muted' }, b.land + ' · ' + b.region)),
        el('button', { type: 'button', class: 'adm-x', 'aria-label': 'Schließen', onclick: function () { dlg.close(); } }, '×')),
      dead && el('p', { class: 'adm-dead' }, st(ph, b.kind) + (hist[ph] && hist[ph].note ? ': ' + hist[ph].note : '')),
      el('ol', { class: 'adm-steps' }, steps.map(function (s, i) {
        var h = hist[s], auto = s === 'anreise' && ph === 'anreise' && !h;
        var cls = !dead && i <= reached ? 'done' + (i === reached ? ' now' : '') : '';
        return el('li', { class: cls },
          el('span', { class: 'dot', 'aria-hidden': 'true' }),
          el('span', null, st(s, b.kind)),
          el('small', null, h ? fmtTime(h.at) + ' · ' + (WHO[h.by] || h.by) + (h.note ? ' · ' + h.note : '') : auto ? 'automatisch, Anreisetag erreicht' : ''));
      })),
      el('div', { class: 'adm-grid' },
        info('Jäger', b.hunter ? [b.hunter.name, b.hunter.email, b.hunter.phone].filter(Boolean).join(' · ') : ''),
        info('Revier', b.partner ? b.partner.name + ' · ' + b.partner.email : 'noch kein Kontakt hinterlegt'),
        info('Termin', (b.dateLabel || '–') + (b.arrive ? ' · Anreise ' + fmtDate(b.arrive) : '')),
        info('Personen', people(b)),
        info('Eingegangen', fmtTime(b.created))),
      b.items && b.items.length && el('div', { class: 'adm-block' }, el('h3', null, 'Gebuchte Leistungen'), el('ul', null, b.items.map(function (i) { return el('li', null, i); }))),
      b.msg && el('div', { class: 'adm-block' }, el('h3', null, 'Nachricht des Jägers'), el('p', null, b.msg)),
      el('div', { class: 'adm-block adm-money' },
        el('h3', null, 'Provision'),
        el('p', null, (b.kind === 'permit' ? 'Erster Jahresbeitrag ' : 'Fester Buchungswert ') + U.eur(c.base) + ' × ' + pct(c.rate) + ' (mind. ' + U.eur(c.min) + ') = ', el('strong', null, U.eur(c.amount))),
        b.final && el('p', { class: 'adm-muted' }, 'Endabrechnung laut Revier: ' + U.eur(b.final.total) + (b.final.trophies ? ' · davon Trophäen ' + U.eur(b.final.trophies) + ' (nicht provisionspflichtig)' : '')),
        el('p', { class: 'adm-muted' }, c.cancelled ? 'Keine Provision, weil storniert oder abgesagt.' :
          c.due ? (c.paid ? 'Bezahlt.' : 'Fällig – in die nächste Sammelrechnung an das Revier aufnehmen.') :
          'Wird fällig bei „' + st(c.dueAt, b.kind) + '“.'),
        c.due && !c.cancelled && el('button', { type: 'button', class: 'btn outline', onclick: function () { B.update(b.id, { paid: !b.paid }); refresh(b.id); } },
          b.paid ? 'Wieder als offen markieren' : 'Als bezahlt markieren')),
      el('div', { class: 'adm-block' },
        el('h3', null, 'Aktionen'),
        el('div', { class: 'adm-actions' },
          ph === 'anfrage' && el('button', { type: 'button', class: 'btn', onclick: function () { forward(b); } }, 'An Revier weiterleiten (E-Mail)'),
          el('button', { type: 'button', class: 'btn outline', onclick: function (e) { copy(link, e.currentTarget); } }, 'Revier-Link kopieren'),
          el('a', { class: 'btn outline', href: link, target: '_blank', rel: 'noopener' }, 'Revier-Ansicht öffnen')),
        el('div', { class: 'adm-set' },
          el('label', { for: 'admSet' }, 'Status von Hand setzen:'), sel, note,
          el('button', { type: 'button', class: 'btn dark', onclick: function () { B.setStatus(b.id, sel.value, 'admin', note.value); refresh(b.id); } }, 'Setzen')),
        el('p', { class: 'adm-muted adm-link' }, 'Revier-Link: ', el('code', null, link))));
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }
  }
  function refresh(id) { render(); open(id); }
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  /* ---------- Provisionsrechner ---------- */
  function calculator() {
    var box = document.getElementById('admCalc');
    var kind = el('select', { 'aria-label': 'Art' }, el('option', { value: 'trip' }, 'Jagdreise'), el('option', { value: 'permit' }, 'Begehungsschein'));
    var base = el('input', { type: 'number', min: '0', step: '10', value: '2970', 'aria-label': 'Fester Buchungswert in Euro' });
    var out = el('p', { class: 'adm-calc-out' });
    function upd() {
      var r = C.forBooking({ kind: kind.value, fix: Number(base.value) || 0, status: 'anfrage', history: [] });
      out.textContent = U.eur(r.base) + ' × ' + pct(r.rate) + ' = ' + U.eur(Math.round(r.base * r.rate)) +
        (r.minApplied ? ' → Mindestprovision greift' : '') + '  ·  Provision: ' + U.eur(r.amount);
    }
    kind.addEventListener('change', upd);
    base.addEventListener('input', upd);
    var t = RR.COMMISSION.trip, p = RR.COMMISSION.permit;
    U.replace(box,
      el('h2', { id: 'h-calc' }, 'Provisionsrechner'),
      el('p', { class: 'adm-muted' }, 'Jagdreise: ' + pct(t.rate) + ' vom festen Buchungswert (ohne Trophäen, Präparat und selbst gebuchte Hotels), mindestens ' + U.eur(t.min) +
        '. Begehungsschein: einmalig ' + pct(p.rate) + ' vom ersten Jahresbeitrag, mindestens ' + U.eur(p.min) + '. Einstellbar in assets/js/commission.js.'),
      el('div', { class: 'adm-set' }, kind, base, el('span', { class: 'adm-muted' }, '€ fester Buchungswert')),
      out);
    upd();
  }

  function render() { var list = visible(); kpis(list); todo(list); board(list); }

  document.querySelectorAll('.adm-seg button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      view.kind = btn.dataset.kind;
      document.querySelectorAll('.adm-seg button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === btn)); });
      render();
    });
  });
  document.getElementById('admQ').addEventListener('input', function (e) { view.q = e.target.value; render(); });
  document.getElementById('admClosed').addEventListener('change', function (e) { view.closed = e.target.checked; render(); });
  document.getElementById('admReset').addEventListener('click', function () {
    if (window.confirm('Alle Buchungen in diesem Browser durch die Demo-Daten ersetzen?')) { B.reset(); render(); }
  });

  calculator();
  render();
  if (location.hash.length > 1) open(decodeURIComponent(location.hash.slice(1)));
})();
