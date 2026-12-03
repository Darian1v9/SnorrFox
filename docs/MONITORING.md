# Buchungs-Monitoring

Stand: 3. Dezember 2026.

Ziel: Wir sehen jederzeit, wo jeder Jäger im Ablauf steht. Das Revier meldet die wichtigen Schritte mit einem Klick, und daraus ergibt sich auch die Provision.

## Ablauf

| Schritt | Wer meldet | Wie |
|---|---|---|
| Anfrage eingegangen | Jäger | Anfrage auf der Angebotsseite bekommt automatisch eine Buchungsnummer (z. B. `SF-2612-K7QM`) |
| An Revier weitergeleitet | wir | In der Admin-Ansicht auf „An Revier weiterleiten“ klicken. Das öffnet eine E-Mail an das Revier mit allen Angaben und dem persönlichen Revier-Link. |
| Vom Revier bestätigt (Vertrag) | Revier | Klick auf „Buchung bestätigen“ im Revier-Link (oder „Absagen“ mit Grund) |
| Reise läuft | automatisch | ab dem Anreisetag |
| Im Revier angekommen | Revier | „Jäger ist angekommen“ |
| Jagd abgeschlossen | Revier | „Jagd abgeschlossen“, optional mit Endbetrag und Trophäengebühren. Jetzt ist die Provision fällig. |
| Bewertet | Jäger | später über einen Bewertungslink |

Für Begehungsscheine ist der Ablauf kürzer: Anfrage → weitergeleitet → Vertrag unterschrieben → Jagdjahr beendet.

**Überfällig** (steht unter „Handlungsbedarf“):
- Anfrage seit mehr als einem Tag nicht weitergeleitet
- Revier hat seit 3 Tagen nicht reagiert
- Anreisetag vorbei, aber keine Ankunft gemeldet
- Abreise mehr als 3 Tage vorbei, aber kein Abschluss gemeldet
- Provision seit mehr als 30 Tagen offen

## Prototyp (jetzt im Repo)

- `admin.html` – Admin-Ansicht: Kennzahlen, Handlungsbedarf, Spalten je Schritt, Details mit Verlauf, Status von Hand setzen, Provisionsrechner
- `partner.html?b=<Nummer>&k=<Schlüssel>` – Revier-Ansicht auf Deutsch und Englisch
- `assets/js/bookings-store.js` – Datenzugriff (`RR.bookings`)
- `assets/js/commission.js` – Provision

**Grenzen des Prototyps:** Alles wird nur im Browser gespeichert (localStorage). Admin-Ansicht und Revier-Link funktionieren also nur auf demselben Gerät und im selben Browser. Gut zum Ausprobieren und Vorführen, nicht für echte Kunden. `admin.html` ist nicht geschützt.

## Was für den echten Betrieb fehlt

1. **Datenbank mit Login.** Vorschlag: [Supabase](https://supabase.com) mit Serverstandort in der EU (Frankfurt). Die Website bleibt auf GitHub Pages, nur `bookings-store.js` spricht dann mit der Datenbank statt mit dem Browser-Speicher.
2. **Revier-Link mit geprüftem Schlüssel.** Der Server prüft den geheimen Schlüssel und erlaubt nur die nächsten sinnvollen Schritte.
3. **Admin-Login** für euch beide (z. B. Supabase Auth mit E-Mail-Link).
4. **Automatische E-Mails** statt `mailto:`: Weiterleitung ans Revier, Erinnerungen bei Überfälligkeit, Bewertungslink nach der Jagd.
5. **Datenschutz:** Datenschutzerklärung, Vertrag zur Auftragsverarbeitung mit dem Datenbank-Anbieter, Löschfristen für Kundendaten.

### Tabellen (Entwurf)

```sql
create table partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  country text,
  created_at timestamptz default now()
);

create table bookings (
  id text primary key,                 -- SF-2612-K7QM
  partner_token text not null,         -- geheimer Schlüssel für den Revier-Link
  kind text not null check (kind in ('trip', 'permit')),
  offer_id text not null,
  title text not null,
  partner_id uuid references partners(id),
  hunter_name text, hunter_email text, hunter_phone text,
  hunters int default 1, guests int default 0,
  date_label text, arrive date, depart date,
  items jsonb,
  fixed_value numeric not null default 0,   -- Grundlage der Provision
  variable_estimate numeric,
  status text not null default 'anfrage',
  final_total numeric, final_trophies numeric,
  commission_paid boolean default false,
  created_at timestamptz default now()
);

create table booking_events (
  id bigserial primary key,
  booking_id text references bookings(id),
  status text not null,
  by_role text not null,               -- jaeger | admin | revier | system
  note text,
  created_at timestamptz default now()
);
```
