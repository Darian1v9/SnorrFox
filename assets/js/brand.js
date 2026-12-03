/* SnorrFox – Markenname an einer Stelle.
 * Ersetzt den alten Arbeitstitel „Revierreise“ in allen Texten (I18N, News, FAQ, Bewertungen …),
 * ohne die großen Datendateien neu hochladen zu müssen. Muss nach allen Daten-Dateien und vor dem Seitenskript geladen werden. */
(function () {
  var BRAND = 'SnorrFox', OLD = /Revierreise/g;
  RR.CONFIG = RR.CONFIG || {};
  RR.CONFIG.brand = BRAND;
  var seen = typeof WeakSet === 'function' ? new WeakSet() : null;
  function walk(o) {
    if (!o || typeof o !== 'object' || o.nodeType) return;
    if (seen) { if (seen.has(o)) return; seen.add(o); }
    Object.keys(o).forEach(function (k) {
      var v = o[k];
      if (typeof v === 'string') { if (v.indexOf('Revierreise') > -1) o[k] = v.replace(OLD, BRAND); }
      else if (v && typeof v === 'object') walk(v);
    });
  }
  Object.keys(RR).forEach(function (k) { if (k !== 'util' && k !== 'ICONS') walk(RR[k]); });
})();
