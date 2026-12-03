/* SnorrFox – Provision (Vorschlag, Erklärung in docs/PROVISION.md). Hier zentral einstellbar.
 *
 * Jagdreise:      rate × fester Buchungswert, mindestens min. Fällig, wenn das Revier „Jagd abgeschlossen“ meldet.
 *                 Fester Buchungswert = Grundpreis × Jäger + Begleitpersonen + Leihwaffe + Jagdführer
 *                 + Unterkunft vom Revier + Anreise/Transfer. NICHT: Trophäen, Präparat, selbst gebuchte Hotels.
 * Begehungsschein: einmalig rate × erster Jahresbeitrag, mindestens min. Fällig mit Vertragsunterschrift.
 * Storniert oder abgesagt: keine Provision. */
window.RR = window.RR || {};

RR.COMMISSION = {
  trip: { rate: 0.10, min: 49, dueAt: 'abgeschlossen' },
  permit: { rate: 0.10, min: 99, dueAt: 'bestaetigt' },
  trophyRate: 0 // Option für später, z. B. 0.05 = 5 % auf die vom Revier gemeldeten Trophäengebühren
};

RR.commission = {
  /* Fester Buchungswert aus der Preisberechnung (pricing.js) */
  baseFromCalc: function (r) {
    return r.lines.reduce(function (sum, l) { return sum + (l.variable || l.selfBook ? 0 : l.amount); }, 0);
  },
  forBooking: function (b) {
    var c = RR.COMMISSION[b.kind] || RR.COMMISSION.trip;
    var base = Number(b.fix) || 0;
    var raw = Math.round(base * c.rate);
    var amount = base > 0 ? Math.max(c.min, raw) : 0;
    var trophies = (b.final && Number(b.final.trophies)) || 0;
    if (RR.COMMISSION.trophyRate && trophies) amount += Math.round(trophies * RR.COMMISSION.trophyRate);
    var cancelled = b.status === 'storniert' || b.status === 'abgelehnt';
    var steps = (RR.STEPS && RR.STEPS[b.kind]) || [];
    var dueIdx = steps.indexOf(c.dueAt);
    var due = !cancelled && dueIdx > -1 && steps.indexOf(b.status) >= dueIdx;
    return { base: base, rate: c.rate, min: c.min, amount: cancelled ? 0 : amount, minApplied: base > 0 && raw < c.min,
      due: due, dueAt: c.dueAt, paid: !!b.paid, cancelled: cancelled };
  }
};
