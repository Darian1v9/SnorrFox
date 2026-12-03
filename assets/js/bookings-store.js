/* SnorrFox – Buchungen und ihr Stand (PROTOTYP)
 * Speichert im Browser (localStorage). Für den echten Betrieb gegen eine Datenbank tauschen
 * (siehe docs/MONITORING.md) – die Funktionen von RR.bookings bleiben dabei gleich. */
window.RR = window.RR || {};

/* Schritte je Angebotsart */
RR.STEPS = {
  trip: ['anfrage', 'weitergeleitet', 'bestaetigt', 'anreise', 'angekommen', 'abgeschlossen', 'bewertet'],
  permit: ['anfrage', 'weitergeleitet', 'bestaetigt', 'abgeschlossen']
};

RR.STATUS_TEXT = {
  anfrage: { de: 'Anfrage eingegangen', en: 'Enquiry received' },
  weitergeleitet: { de: 'An Revier weitergeleitet', en: 'Sent to the hunting area' },
  bestaetigt: { de: 'Vom Revier bestätigt', en: 'Confirmed by the hunting area', permit: { de: 'Vertrag unterschrieben', en: 'Contract signed' } },
  anreise: { de: 'Reise läuft', en: 'Travelling' },
  angekommen: { de: 'Im Revier angekommen', en: 'Arrived at the hunting area' },
  abgeschlossen: { de: 'Jagd abgeschlossen', en: 'Hunt completed', permit: { de: 'Jagdjahr beendet', en: 'Season ended' } },
  bewertet: { de: 'Bewertet', en: 'Reviewed' },
  storniert: { de: 'Storniert', en: 'Cancelled' },
  abgelehnt: { de: 'Vom Revier abgesagt', en: 'Declined by the hunting area' }
};
RR.statusText = function (s, kind, lang) {
  var x = RR.STATUS_TEXT[s];
  if (!x) return s;
  var y = (kind && x[kind]) || x;
  return y[lang || 'de'] || y.de;
};

/* Ansprechpartner der Reviere (BEISPIELDATEN) – später aus der Datenbank */
RR.PARTNER_CONTACTS = {
  o1: { name: 'Revier Westpommern', email: 'revier-westpommern@example.com' },
  o2: { name: 'Revier Masuren', email: 'revier-masuren@example.com' },
  o3: { name: 'Jagdgesellschaft Nógrád', email: 'nograd@example.com' },
  o4: { name: 'Revier Somogy', email: 'somogy@example.com' },
  o5: { name: 'Revier Lebuser Land', email: 'lebus@example.com' },
  o6: { name: 'Revier Südböhmen', email: 'jizni-cechy@example.com' },
  o7: { name: 'Niederwildrevier Pannonien', email: 'pannonien@example.com' },
  p1: { name: 'Pächter Uckermark', email: 'uckermark@example.com' },
  p2: { name: 'Pächter Schwäbische Alb', email: 'alb@example.com' },
  p3: { name: 'Forstrevier Mecklenburg', email: 'mecklenburg@example.com' },
  p4: { name: 'Jagd Waldviertel', email: 'waldviertel@example.com' }
};

RR.bookings = (function () {
  var KEY = 'sf-bookings-v1';
  function load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function save(list) { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} }
  function nowIso() { return new Date().toISOString(); }
  function today() { return new Date().toISOString().slice(0, 10); }
  function rid(n) {
    var c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = '';
    var rnd = window.crypto && crypto.getRandomValues ? crypto.getRandomValues(new Uint32Array(n)) : null;
    for (var i = 0; i < n; i++) s += c[(rnd ? rnd[i] : Math.floor(Math.random() * 1e9)) % c.length];
    return s;
  }
  function newId() {
    var d = new Date();
    return 'SF-' + String(d.getFullYear()).slice(2) + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + rid(4);
  }

  function all() { var l = load(); if (!Array.isArray(l)) { l = seed(); save(l); } return l; }
  function get(id) { return all().filter(function (b) { return b.id === id; })[0] || null; }
  function change(id, fn) {
    var l = all();
    l.forEach(function (b) { if (b.id === id) fn(b); });
    save(l);
    return get(id);
  }

  /* Neue Anfrage (von der Angebotsseite oder der Begehungsschein-Seite) */
  function create(data) {
    var l = all();
    var b = Object.assign({ id: newId(), key: rid(16), status: 'anfrage', created: nowIso(), paid: false, history: [{ s: 'anfrage', at: nowIso(), by: 'jaeger', note: '' }] }, data);
    l.unshift(b);
    save(l);
    return b;
  }
  /* Status setzen – by: 'admin' | 'revier' | 'jaeger' | 'system' */
  function setStatus(id, s, by, note, extra) {
    return change(id, function (b) {
      b.status = s;
      b.history.push({ s: s, at: nowIso(), by: by || 'admin', note: note || '' });
      if (extra) Object.assign(b, extra);
    });
  }
  function update(id, patch) { return change(id, function (b) { Object.assign(b, patch); }); }

  /* Angezeigter Stand: Ist der Anreisetag erreicht, läuft die Reise automatisch */
  function phase(b) {
    if (b.kind === 'trip' && b.status === 'bestaetigt' && b.arrive && today() >= b.arrive) return 'anreise';
    return b.status;
  }
  function partnerLink(b) {
    return location.origin + location.pathname.replace(/[^\/]*$/, '') + 'partner.html?b=' + encodeURIComponent(b.id) + '&k=' + b.key;
  }
  function reset() { var l = seed(); save(l); return l; }

  /* ---------- Demo-Daten, Daten relativ zu heute ---------- */
  function day(n) { var d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
  function at(n, hour) { var d = new Date(); d.setDate(d.getDate() + n); d.setHours(hour || 10, 0, 0, 0); return d.toISOString(); }
  function label(a, b) {
    var f = function (iso, y) { var d = new Date(iso + 'T12:00:00'); return d.toLocaleDateString('de-DE', y ? { day: '2-digit', month: '2-digit', year: 'numeric' } : { day: '2-digit', month: '2-digit' }); };
    return f(a) + '–' + f(b, true);
  }
  function hist(rows) { return rows.map(function (r) { return { s: r[0], at: at(r[1], r[2]), by: r[3], note: r[4] || '' }; }); }
  function trip(id, offerId, title, land, region, hunter, h, g, a, d, items, fix, status, history, extra) {
    var b = { id: id, key: 'demo' + id.slice(-2) + 'k3y', kind: 'trip', offerId: offerId, title: title, land: land, region: region,
      partner: RR.PARTNER_CONTACTS[offerId], hunter: hunter, h: h, g: g,
      dateLabel: a ? label(day(a), day(d)) : '', arrive: a != null ? day(a) : '', depart: d != null ? day(d) : '',
      items: items, fix: fix, status: status, created: history[0].at, paid: false, history: history };
    return Object.assign(b, extra || {});
  }
  function seed() {
    var rows = [
      trip('SF-DEMO-01', 'o1', 'Drückjagd Westpommern', 'Polen', 'Westpommern', { name: 'Markus W.', email: 'markus@example.com', phone: '' }, 2, 0, 40, 43,
        ['Grundpaket: 2 × 1.290 €', 'Revier: Pension, Halbpension: 2 × 195 €'], 2970, 'anfrage', hist([['anfrage', -3, 9, 'jaeger']])),
      trip('SF-DEMO-03', 'o4', 'Hirschbrunft in Somogy', 'Ungarn', 'Somogy', { name: 'Thomas K.', email: 'thomas@example.com', phone: '+49 151 0000000' }, 1, 1, 60, 64,
        ['Grundpaket: 1 × 1.900 €', 'Revier: Jagdhaus, Vollpension: 2 × 440 €', 'Flughafentransfer Budapest: 2 × 150 €', 'Begleitperson: 150 €'], 3230, 'weitergeleitet',
        hist([['anfrage', -6, 18, 'jaeger'], ['weitergeleitet', -5, 9, 'admin', 'per E-Mail an somogy@example.com']])),
      trip('SF-DEMO-04', 'o2', 'Rehbock in Masuren', 'Polen', 'Ermland-Masuren', { name: 'Julia S.', email: 'julia@example.com', phone: '' }, 1, 0, 24, 27,
        ['Grundpaket: 1 × 890 €', 'Leihwaffe: 180 €', 'Persönlicher Jagdführer: 360 €', 'Revier: Gästehaus: 165 €'], 1595, 'bestaetigt',
        hist([['anfrage', -14, 20, 'jaeger'], ['weitergeleitet', -13, 9, 'admin'], ['bestaetigt', -11, 16, 'revier']])),
      trip('SF-DEMO-05', 'o3', 'Sau-Drückjagd Nógrád, Pauschale', 'Ungarn', 'Nógrád', { name: 'Stefan B.', email: 'stefan@example.com', phone: '' }, 3, 0, 0, 2,
        ['Grundpaket: 3 × 1.150 €', 'Revier: Jagdschloss, Vollpension: 3 × 240 €'], 4170, 'bestaetigt',
        hist([['anfrage', -30, 11, 'jaeger'], ['weitergeleitet', -29, 9, 'admin'], ['bestaetigt', -27, 14, 'revier']])),
      trip('SF-DEMO-06', 'o6', 'Ansitz auf Sauen, Südböhmen', 'Tschechien', 'Südböhmen', { name: 'Andreas M.', email: 'andreas@example.com', phone: '' }, 1, 0, -2, 1,
        ['Grundpaket: 1 × 640 €', 'Revier: Jagdhütte: 135 €'], 775, 'angekommen',
        hist([['anfrage', -21, 19, 'jaeger'], ['weitergeleitet', -20, 9, 'admin'], ['bestaetigt', -18, 12, 'revier'], ['angekommen', -2, 17, 'revier']])),
      trip('SF-DEMO-07', 'o5', 'Drückjagd Lebuser Land', 'Polen', 'Lebuser Land', { name: 'Peter H.', email: 'peter@example.com', phone: '' }, 2, 0, -12, -10,
        ['Grundpaket: 2 × 690 €'], 1380, 'abgeschlossen',
        hist([['anfrage', -40, 10, 'jaeger'], ['weitergeleitet', -39, 9, 'admin'], ['bestaetigt', -37, 15, 'revier'], ['angekommen', -12, 18, 'revier'], ['abgeschlossen', -9, 10, 'revier', 'Endbetrag 1.830 €, davon Trophäen 450 €']]),
        { final: { total: 1830, trophies: 450 } }),
      trip('SF-DEMO-08', 'o7', 'Niederwild-Treibjagd Pannonien', 'Ungarn', 'Westtransdanubien', { name: 'Familie R.', email: 'r@example.com', phone: '' }, 4, 0, -45, -43,
        ['Grundpaket: 4 × 980 €', 'Revier: Landgasthof: 4 × 120 €'], 4400, 'bewertet',
        hist([['anfrage', -80, 10, 'jaeger'], ['weitergeleitet', -79, 9, 'admin'], ['bestaetigt', -77, 15, 'revier'], ['angekommen', -45, 18, 'revier'], ['abgeschlossen', -43, 12, 'revier'], ['bewertet', -40, 20, 'jaeger', '5 von 5 Sternen']]),
        { paid: true, final: { total: 5600, trophies: 1200 } }),
      trip('SF-DEMO-09', 'o1', 'Drückjagd Westpommern', 'Polen', 'Westpommern', { name: 'Klaus D.', email: 'klaus@example.com', phone: '' }, 1, 0, 50, 53,
        ['Grundpaket: 1 × 1.290 €'], 1290, 'storniert',
        hist([['anfrage', -10, 10, 'jaeger'], ['weitergeleitet', -9, 9, 'admin'], ['storniert', -7, 13, 'admin', 'Jäger hat vor der Bestätigung abgesagt']]))
    ];
    var permit = function (id, pid, title, region, land, hunter, fee, status, history) {
      return { id: id, key: 'demo' + id.slice(-2) + 'k3y', kind: 'permit', offerId: pid, title: title, land: land, region: region, partner: RR.PARTNER_CONTACTS[pid],
        hunter: hunter, h: 1, g: 0, dateLabel: '1 Jagdjahr', arrive: '', depart: '', items: ['Jahresbeitrag: ' + fee.toLocaleString('de-DE') + ' €'],
        fix: fee, status: status, created: history[0].at, paid: false, history: history };
    };
    rows.splice(1, 0, permit('SF-DEMO-02', 'p2', 'Rehwild-Begehungsschein Schwäbische Alb', 'Baden-Württemberg · Schwäbische Alb', 'Deutschland',
      { name: 'Michael F.', email: 'michael@example.com', phone: '' }, 1200, 'anfrage', hist([['anfrage', 0, 8, 'jaeger']])));
    rows.push(permit('SF-DEMO-10', 'p1', 'Begehungsschein Uckermark', 'Brandenburg · Uckermark', 'Deutschland',
      { name: 'Sven L.', email: 'sven@example.com', phone: '' }, 1800, 'bestaetigt',
      hist([['anfrage', -20, 21, 'jaeger'], ['weitergeleitet', -19, 9, 'admin'], ['bestaetigt', -8, 11, 'revier', 'Vertrag nach Revierbegang unterschrieben']])));
    rows.push(permit('SF-DEMO-11', 'p3', 'Hochwildrevier Mecklenburg, Jahresabschuss', 'Mecklenburg-Vorpommern', 'Deutschland',
      { name: 'Oliver T.', email: 'oliver@example.com', phone: '' }, 3400, 'weitergeleitet',
      hist([['anfrage', -2, 19, 'jaeger'], ['weitergeleitet', -1, 9, 'admin']])));
    return rows;
  }

  return { all: all, get: get, create: create, setStatus: setStatus, update: update, phase: phase, partnerLink: partnerLink, reset: reset };
})();
