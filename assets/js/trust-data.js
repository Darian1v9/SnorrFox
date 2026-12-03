/* Kennzahlen für die Startseite („SnorrFox in Zahlen“)
 * --------------------------------------------------
 * Regeln, damit es seriös wirkt und nicht nach Abzocke:
 *  1. Nur echte Zahlen mit Stand-Datum und Herkunft. Nie schätzen, nie aufrunden (4.380 wird zu „4.300+“).
 *  2. Eine Zahl erscheint erst ab der Schwelle in `min`. Vorher bleibt sie weg – lieber keine Zahl als „3 Buchungen“.
 *  3. Kein Live-Hochzählen, kein „12 Leute schauen gerade“, keine künstliche Verknappung.
 *  4. Zufriedenheit immer als Durchschnitt MIT Anzahl der Bewertungen, nie „100 % zufrieden“.
 *  5. sample: true zeigt den Hinweis „Beispielwerte“. Vor dem Start auf false setzen und echte Werte eintragen.
 *
 * Woher kommen die Zahlen später?
 *  - visitors30d: aus der Besucherzählung (z. B. GoatCounter, ohne Cookies). Code unten bei `goatcounter` eintragen.
 *  - bookings: Buchungen mit Status „abgeschlossen“ aus der Admin-Ansicht (admin.html).
 *  - reviews: aus den Bewertungen, die nur Jäger mit bestätigter Buchung abgeben können.
 */
window.RR = window.RR || {};
RR.TRUST = {
  enabled: true,
  sample: true,
  asOf: '2026-12-01',
  visitors30d: 4380,
  bookings: 126,
  reviews: { count: 38, avg: 4.7, recommendPct: 92 },
  min: { visitors30d: 1000, bookings: 25, reviews: 10 },
  goatcounter: '' // z. B. 'snorrfox' für https://snorrfox.goatcounter.com – leer = keine Zählung
};
