# Provisionsmodell – Vorschlag

Stand: 3. Dezember 2026. Umgesetzt in `assets/js/commission.js` (Sätze dort änderbar) und sichtbar in `admin.html` (Provisionsrechner) und auf der Revier-Ansicht `partner.html`.

## Kurz

| | Jagdreise | Begehungsschein |
|---|---|---|
| Wer zahlt | das Revier | der Pächter |
| Satz | **10 % vom festen Buchungswert** | **einmalig 10 % vom ersten Jahresbeitrag** |
| Mindestens | 49 € je Buchung | 99 € |
| Fällig | wenn das Revier „Jagd abgeschlossen“ meldet | mit der Vertragsunterschrift |
| Storno / Absage | keine Provision | keine Provision |
| Abrechnung | eine Sammelrechnung pro Revier und Monat, Zahlungsziel 14 Tage | |

Jäger zahlen nichts an uns. Die Aussage „Keine Vorauszahlung an uns“ auf der Website bleibt damit richtig.

## Was ist der „feste Buchungswert“?

Alles, was bei der Anfrage feststeht und an das Revier geht:

- Grundpreis × Anzahl Jäger
- Begleitpersonen
- Leihwaffe, persönlicher Jagdführer
- Unterkunft vom Revier
- Anreise oder Transfer über das Revier

**Nicht dabei:** Abschuss- und Trophäengebühren, Präparat (beides nur bei Erlegung, erst nach der Jagd bekannt) und Hotels, die der Jäger selbst bucht.

Der Baukasten auf der Angebotsseite rechnet diesen Wert schon aus. Er wird bei jeder Anfrage mit der Buchungsnummer gespeichert.

**Beispiel:** Drückjagd Westpommern, 2 Jäger, Pension → 2 × 1.290 € + 2 × 195 € = 2.970 € → Provision **297 €**. Kommen danach Trophäen für 800 € dazu, ändert das an der Provision nichts.

## Warum so und nicht anders?

| Modell | Vorteil | Nachteil |
|---|---|---|
| % auf alles inkl. Trophäen | höchster Umsatz | Endbetrag erst nach der Jagd bekannt. Wir müssten die Rechnungen der Reviere prüfen, und es gibt Streit über Vermessung und Strecke. |
| **% auf festen Buchungswert (Empfehlung)** | Betrag steht bei der Bestätigung fest, das Revier kann ihn nachrechnen, einfach zu erklären | Der Trophäen-Umsatz fehlt uns. |
| Feste Gebühr pro Jäger (z. B. 79 €) | am einfachsten | bei teuren Jagden (Hirschbrunft) zu wenig, bei günstigen (Ansitz Tschechien) zu viel |
| Monatsabo für Reviere | kein Tracking nötig | schwer zu verkaufen, solange wir noch keine Buchungen vorweisen können |
| Servicegebühr beim Jäger | Revier zahlt nichts | widerspricht „keine Vorauszahlung an uns“, Jäger vergleichen Preise |

Für den Start ist das Prozent-Modell am einfachsten zu verkaufen: Das Revier zahlt nur, wenn über uns wirklich eine Jagd stattgefunden hat.

## Später möglich

- **Anteil an den Trophäen:** z. B. 5 % auf die tatsächlich abgerechneten Trophäengebühren. Das Revier trägt den Betrag beim Abschluss ein (das Feld gibt es auf `partner.html` schon). Einschalten mit `trophyRate: 0.05` in `commission.js`.
- **Staffel:** ab z. B. 20 Buchungen im Jahr nur noch 8 %.
- **Begehungsscheine** alternativ zum Festpreis (z. B. 150 €), wenn Prozente bei hohen Jahresbeiträgen schwer zu verkaufen sind.

## So wird die Provision abgesichert

- Das Revier bestätigt jede Buchung über seinen Link (`partner.html`). Damit sind Buchung, Datum und Betrag dokumentiert.
- **Vermittlungsvertrag mit jedem Revier:** Provisionssatz, Fälligkeit, Zahlungsziel, Kundenschutz (z. B. 24 Monate: Bucht ein über uns gekommener Jäger in dieser Zeit direkt beim Revier, fällt die Provision trotzdem an), Auskunftsrecht.
- In der Admin-Ansicht wird angezeigt, welche Provision fällig ist und ob sie bezahlt wurde. Was länger als 30 Tage offen ist, steht unter „Handlungsbedarf“.

## Vor dem Start klären

- Sätze und Mindestbeträge mit zwei, drei Revieren testen, bevor sie auf „Für Reviere“ stehen. Bisher stehen die Konditionen bewusst noch nicht auf der Website.
- Vertrag und Steuer mit Anwalt bzw. Steuerberater klären. Rechnungen an Reviere im EU-Ausland laufen in der Regel ohne deutsche Umsatzsteuer (Reverse-Charge), das sollte aber geprüft werden.
