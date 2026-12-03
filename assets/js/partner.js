/* SnorrFox – Revier-Ansicht (PROTOTYP): Das Revier bestätigt per Link und meldet Ankunft und Abschluss.
 * Aufruf: partner.html?b=<Buchungsnummer>&k=<geheimer Schlüssel>. */
(function () {
  var U = RR.util, el = U.el, B = RR.bookings, C = RR.commission;
  var params = new URLSearchParams(location.search);
  var lang = U.getLang();
  var mode = '';
  var box = document.getElementById('partnerBox');

  var TX = {
    de: {
      proto: 'Prototyp: Diese Ansicht speichert nur in diesem Browser. Im echten Betrieb landet jeder Klick direkt bei SnorrFox.',
      notFound: 'Link ungültig', notFoundText: 'Diese Buchung gibt es nicht oder der Link ist unvollständig. Bitte nutzt den Link aus unserer E-Mail.',
      booking: 'Buchung {id}', kindTrip: 'Jagdreise', kindPermit: 'Begehungsschein',
      date: 'Termin', people: 'Personen', hunter: 'Jäger', items: 'Gebuchte Leistungen', msg: 'Nachricht des Jägers', status: 'Aktueller Stand',
      hunters: '{h} Jäger', guests: ' + {g} Begleitperson(en)',
      next: 'Was ist zu tun?',
      confirm: 'Buchung bestätigen', confirmPermit: 'Vertrag ist unterschrieben', decline: 'Absagen',
      declineReason: 'Grund (optional), z. B. Termin ausgebucht', sendDecline: 'Absage senden',
      arrived: 'Jäger ist angekommen', cancel: 'Buchung wurde storniert', cancelReason: 'Grund (optional)', sendCancel: 'Stornierung senden',
      finish: 'Jagd abgeschlossen', finishPermit: 'Jagdjahr beendet',
      finalTotal: 'Endbetrag laut eurer Rechnung in € (optional)', finalTrophies: 'davon Trophäen- und Abschussgebühren in € (optional)', sendFinish: 'Abschluss melden',
      back: 'Zurück', saved: 'Danke! Der neue Stand ist gespeichert.',
      doneText: 'Diese Buchung ist abgeschlossen. Danke für die Zusammenarbeit!',
      deadText: 'Diese Buchung ist beendet: {s}.',
      commission: 'Vermittlungsprovision',
      commissionTrip: '{rate} des festen Buchungswerts ({base}) = {amount}. Fällig, sobald „{due}“ gemeldet ist. Trophäen- und Abschussgebühren sind ausgenommen. Bei Absage oder Storno fällt keine Provision an.',
      commissionPermit: 'Einmalig {rate} des ersten Jahresbeitrags ({base}) = {amount}. Fällig mit der Vertragsunterschrift.'
    },
    en: {
      proto: 'Prototype: this page only saves in this browser. In live operation every click goes straight to SnorrFox.',
      notFound: 'Invalid link', notFoundText: 'This booking does not exist or the link is incomplete. Please use the link from our email.',
      booking: 'Booking {id}', kindTrip: 'Hunting trip', kindPermit: 'Season permit',
      date: 'Date', people: 'People', hunter: 'Hunter', items: 'Booked services', msg: 'Message from the hunter', status: 'Current status',
      hunters: '{h} hunter(s)', guests: ' + {g} guest(s)',
      next: 'What needs doing?',
      confirm: 'Confirm booking', confirmPermit: 'Contract is signed', decline: 'Decline',
      declineReason: 'Reason (optional), e.g. date fully booked', sendDecline: 'Send decline',
      arrived: 'Hunter has arrived', cancel: 'Booking was cancelled', cancelReason: 'Reason (optional)', sendCancel: 'Send cancellation',
      finish: 'Hunt completed', finishPermit: 'Season ended',
      finalTotal: 'Final amount on your invoice in € (optional)', finalTrophies: 'of which trophy and shooting fees in € (optional)', sendFinish: 'Report completion',
      back: 'Back', saved: 'Thank you! The new status has been saved.',
      doneText: 'This booking is complete. Thank you for working with us!',
      deadText: 'This booking has ended: {s}.',
      commission: 'Booking commission',
      commissionTrip: '{rate} of the fixed booking value ({base}) = {amount}. Due once “{due}” has been reported. Trophy and shooting fees are excluded. No commission if declined or cancelled.',
      commissionPermit: 'One-off {rate} of the first annual fee ({base}) = {amount}. Due when the contract is signed.'
    }
  };
  function T(k, v) {
    var s = (TX[lang] && TX[lang][k]) || TX.de[k] || k;
    if (v) Object.keys(v).forEach(function (n) { s = s.split('{' + n + '}').join(v[n]); });
    return s;
  }

  function row(label, value) { return el('div', { class: 'adm-info' }, el('span', null, label), el('strong', null, value || '–')); }

  function act(b, s, note, extra) {
    B.setStatus(b.id, s, 'revier', note || '', extra);
    mode = 'saved';
    render();
  }

  function actions(b, ph) {
    var permit = b.kind === 'permit';
    var reason = el('textarea', { rows: '3', placeholder: mode === 'decline' ? T('declineReason') : T('cancelReason') });
    if (mode === 'decline' || mode === 'cancel') {
      var s = mode === 'decline' ? 'abgelehnt' : 'storniert';
      return el('div', { class: 'pt-actions' }, reason,
        el('button', { type: 'button', class: 'btn', onclick: function () { act(b, s, reason.value); } }, mode === 'decline' ? T('sendDecline') : T('sendCancel')),
        el('button', { type: 'button', class: 'btn outline', onclick: function () { mode = ''; render(); } }, T('back')));
    }
    if (mode === 'finish') {
      var total = el('input', { type: 'number', min: '0', step: '10', inputmode: 'numeric' });
      var tro = el('input', { type: 'number', min: '0', step: '10', inputmode: 'numeric' });
      return el('div', { class: 'pt-actions' },
        el('div', { class: 'pt-fields' }, el('label', null, T('finalTotal'), total), el('label', null, T('finalTrophies'), tro)),
        el('button', { type: 'button', class: 'btn', onclick: function () {
          var f = { total: Number(total.value) || 0, trophies: Number(tro.value) || 0 };
          act(b, 'abgeschlossen', f.total ? 'Endbetrag ' + U.eur(f.total) + (f.trophies ? ', davon Trophäen ' + U.eur(f.trophies) : '') : '', f.total ? { final: f } : null);
        } }, T('sendFinish')),
        el('button', { type: 'button', class: 'btn outline', onclick: function () { mode = ''; render(); } }, T('back')));
    }
    if (ph === 'anfrage' || ph === 'weitergeleitet') {
      return el('div', { class: 'pt-actions' },
        el('button', { type: 'button', class: 'btn btn-lg', onclick: function () { act(b, 'bestaetigt'); } }, permit ? T('confirmPermit') : T('confirm')),
        el('button', { type: 'button', class: 'btn outline', onclick: function () { mode = 'decline'; render(); } }, T('decline')));
    }
    if (permit && ph === 'bestaetigt') {
      return el('div', { class: 'pt-actions' },
        el('button', { type: 'button', class: 'btn', onclick: function () { act(b, 'abgeschlossen'); } }, T('finishPermit')),
        el('button', { type: 'button', class: 'btn outline', onclick: function () { mode = 'cancel'; render(); } }, T('cancel')));
    }
    if (ph === 'bestaetigt' || ph === 'anreise') {
      return el('div', { class: 'pt-actions' },
        el('button', { type: 'button', class: 'btn btn-lg', onclick: function () { act(b, 'angekommen'); } }, T('arrived')),
        el('button', { type: 'button', class: 'btn outline', onclick: function () { mode = 'cancel'; render(); } }, T('cancel')));
    }
    if (ph === 'angekommen') {
      return el('div', { class: 'pt-actions' },
        el('button', { type: 'button', class: 'btn btn-lg', onclick: function () { mode = 'finish'; render(); } }, T('finish')));
    }
    if (ph === 'storniert' || ph === 'abgelehnt') return el('p', { class: 'pt-done' }, T('deadText', { s: RR.statusText(ph, b.kind, lang) }));
    return el('p', { class: 'pt-done' }, T('doneText'));
  }

  function render() {
    var b = B.get(params.get('b'));
    if (!b || b.key !== params.get('k')) {
      U.replace(box, el('div', { class: 'pt-card' }, el('h1', null, T('notFound')), el('p', null, T('notFoundText'))));
      return;
    }
    var ph = B.phase(b), c = C.forBooking(b);
    var ppl = b.kind === 'permit' ? T('hunters', { h: 1 }) : T('hunters', { h: b.h }) + (b.g ? T('guests', { g: b.g }) : '');
    var saved = mode === 'saved';
    if (saved) mode = '';
    U.replace(box,
      el('p', { class: 'adm-banner' }, T('proto')),
      el('div', { class: 'pt-card' },
        el('span', { class: 'adm-id' }, (b.kind === 'permit' ? T('kindPermit') : T('kindTrip')) + ' · ' + (b.partner ? b.partner.name : '')),
        el('h1', null, T('booking', { id: b.id })),
        el('p', { class: 'pt-title' }, b.title + ' · ' + b.region),
        el('div', { class: 'pt-status' }, el('span', null, T('status')), el('strong', null, RR.statusText(ph, b.kind, lang))),
        saved && el('p', { class: 'pt-done', role: 'status' }, '✓ ' + T('saved')),
        el('div', { class: 'adm-grid' },
          row(T('date'), b.dateLabel),
          row(T('people'), ppl),
          row(T('hunter'), b.hunter ? [b.hunter.name, b.hunter.email, b.hunter.phone].filter(Boolean).join(' · ') : '')),
        b.items && b.items.length && el('div', { class: 'adm-block' }, el('h3', null, T('items')), el('ul', null, b.items.map(function (i) { return el('li', null, i); }))),
        b.msg && el('div', { class: 'adm-block' }, el('h3', null, T('msg')), el('p', null, b.msg)),
        el('div', { class: 'adm-block' }, el('h3', null, T('next')), actions(b, ph)),
        !c.cancelled && el('div', { class: 'adm-block pt-commission' }, el('h3', null, T('commission')),
          el('p', { class: 'adm-muted' }, T(b.kind === 'permit' ? 'commissionPermit' : 'commissionTrip', {
            rate: Math.round(c.rate * 100) + ' %', base: U.eur(c.base), amount: U.eur(c.amount), due: RR.statusText(c.dueAt, b.kind, lang) })))));
  }

  document.querySelectorAll('.lang-switch button').forEach(function (btn) {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    btn.addEventListener('click', function () {
      lang = btn.dataset.lang;
      U.saveLang(lang);
      document.documentElement.lang = lang;
      document.querySelectorAll('.lang-switch button').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.lang === lang)); });
      render();
    });
  });
  document.documentElement.lang = lang;
  render();
})();
