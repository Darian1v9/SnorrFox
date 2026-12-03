/* Zusätzliche Texte (Dez. 2026): Angebotsarten, Begehungsscheine/Dauerjagd, News national/international, Kennzahlen.
 * Ergänzt RR.I18N, ohne die große i18n.js anzufassen. */
(function () {
  var add = function (lang, texts) { RR.I18N[lang] = Object.assign(RR.I18N[lang] || {}, texts); };
  Object.assign(RR.TERMS_EN, { 'Deutschland': 'Germany', 'Österreich': 'Austria' });

  add('de', {
    kicker: 'Jagdreisen & Begehungsscheine · auf Deutsch',
    navPermits: 'Begehungsscheine',
    tabsLabel: 'Angebotsart',
    tabTrips: 'Jagdreisen', tabTripsSub: 'Einzelne Jagden mit Termin und Bausteinen',
    tabPermits: 'Begehungsscheine', tabPermitsSub: 'Dauerjagd für ein ganzes Jagdjahr',
    prLead: 'Ihr bietet Jagden oder Begehungsscheine an – in Polen, Ungarn, Tschechien, Deutschland oder Österreich? Tragt euer Revier ein – wir melden uns und bringen euer Angebot gemeinsam mit euch auf SnorrFox.',

    /* ---------- Begehungsscheine / Dauerjagd ---------- */
    pmTitle: 'SnorrFox – Begehungsscheine & Dauerjagd',
    pmKicker: 'Dauerjagd',
    pmH1a: 'Dein Revier', pmH1b: 'für das ganze Jagdjahr.',
    pmLead: 'Begehungsscheine in Deutschland und Österreich: regelmäßig jagen, ohne selbst zu pachten. Abschuss, Kosten und Pflichten stehen vorher fest.',
    pmWhatTitle: 'Was ist ein Begehungsschein?', pmWhatSub: 'Kurz erklärt – bevor du anfragst.',
    pmW1t: 'Jagen ohne Pacht', pmW1p: 'Der Pächter erlaubt dir, in seinem Revier zu jagen – meist für ein Jagdjahr (in Deutschland 1. April bis 31. März). Je nach Bundesland muss der Schein der Jagdbehörde gemeldet werden.',
    pmW2t: 'Fester Abschuss', pmW2p: 'Was du erlegen darfst, ist vorher vereinbart, zum Beispiel Sauen frei, zwei Böcke und weibliches Rehwild. Weitere Trophäenträger nach Preisliste.',
    pmW3t: 'Mitarbeit im Revier', pmW3p: 'Viele Reviere erwarten Hilfe bei Hochsitzbau, Kirrungen oder Wildschadensverhütung. Wie viel, steht bei jedem Angebot.',
    pmListTitle: 'Freie Begehungsscheine', pmFound1: '1 Begehungsschein gefunden', pmFoundN: '{n} Begehungsscheine gefunden',
    pmAllCountries: 'Alle Länder', pmAllSpecies: 'Alle Wildarten', pmMaxFee: 'Jahresbeitrag bis', pmAnyFee: 'Beliebig',
    pmPerYear: 'pro Jagdjahr', pmFee: 'Jahresbeitrag', pmYear: 'Jahr',
    pmSlots: '{n} Plätze frei', pmSlots1: '1 Platz frei', pmNoSlots: 'Warteliste',
    pmArea: '{n} ha', pmStands: '{n} Ansitzeinrichtungen', pmDetails: 'Details ansehen', pmEnquire: 'Unverbindlich anfragen',
    pmAbschuss: 'Abschuss im Jagdjahr', pmCosts: 'Kosten', pmDuties: 'Mitarbeit & Pflichten', pmNeeds: 'Voraussetzungen', pmTerm: 'Laufzeit', pmTravel: 'Anfahrt', pmWildbret: 'Wildbret',
    pmEmpty: 'Kein Begehungsschein passt zu deinen Filtern.',
    pmNote: 'Beispieldaten im Entwurf. Den Vertrag schließt du direkt mit dem Pächter – keine Vorauszahlung an uns.',
    pmFormTitle: 'Anfrage Begehungsschein', pmFormIntro: 'Wir leiten deine Anfrage an den Pächter weiter. Meist folgt ein Kennenlernen im Revier.',
    pmLicense: 'Jagdschein seit (Jahr)', pmMailSubject: 'Anfrage Begehungsschein: {t}',
    pmHomeTitle: 'Dauerjagd: Begehungsscheine', pmHomeSub: 'Regelmäßig im selben Revier jagen – ein ganzes Jagdjahr lang.', pmHomeAll: 'Alle Begehungsscheine →',
    bookingRef: 'Buchungsnummer',

    /* ---------- News: national / international ---------- */
    newsScopeLabel: 'Bereich', scopeAll: 'Alle', scopeNational: 'National', scopeIntl: 'International',
    scopeNationalTip: 'Deutschland', scopeIntlTip: 'EU, Gastländer und Nachbarländer',

    /* ---------- Kennzahlen ---------- */
    trTitle: 'SnorrFox in Zahlen',
    trVisitors: 'Besucher in den letzten 30 Tagen', trBookings: 'vermittelte Jagden', trRating: 'Ø Bewertung von {n} Jägern', trRecommend: 'würden wieder über uns buchen',
    trSrcVisitors: 'gezählt ohne Cookies', trSrcBookings: 'vom Revier bestätigt', trSrcReviews: 'nur Jäger mit bestätigter Buchung', trRecSrc: 'aus {n} Bewertungen',
    trAsOf: 'Stand: {d}. Wir schätzen und runden keine Zahlen auf.',
    trSample: 'Beispielwerte – vor dem Start durch echte Zahlen ersetzen'
  });

  add('en', {
    kicker: 'Hunting trips & season permits',
    navPermits: 'Season permits',
    tabsLabel: 'Type of offer',
    tabTrips: 'Hunting trips', tabTripsSub: 'Single hunts with date and options',
    tabPermits: 'Season permits', tabPermitsSub: 'Hunt one area for a whole season',
    prLead: 'Do you offer hunts or season permits – in Poland, Hungary, the Czech Republic, Germany or Austria? List your hunting area – we will get in touch and bring your offer onto SnorrFox together with you.',

    pmTitle: 'SnorrFox – Season permits',
    pmKicker: 'Season permit',
    pmH1a: 'Your hunting area', pmH1b: 'for the whole season.',
    pmLead: 'Season permits (Begehungsscheine) in Germany and Austria: hunt regularly without leasing an area yourself. Bag, costs and duties are agreed up front.',
    pmWhatTitle: 'What is a season permit?', pmWhatSub: 'In short – before you enquire.',
    pmW1t: 'Hunt without a lease', pmW1p: 'The leaseholder allows you to hunt in the area – usually for one hunting year (in Germany 1 April to 31 March). Depending on the state, the permit has to be registered with the hunting authority.',
    pmW2t: 'Agreed bag', pmW2p: 'What you may shoot is agreed in advance, for example boar unlimited, two roe bucks and female roe deer. Further trophy animals according to the price list.',
    pmW3t: 'Helping in the area', pmW3p: 'Many areas expect help with building stands, bait sites or preventing crop damage. How much is stated in every offer.',
    pmListTitle: 'Available season permits', pmFound1: '1 season permit found', pmFoundN: '{n} season permits found',
    pmAllCountries: 'All countries', pmAllSpecies: 'All species', pmMaxFee: 'Annual fee up to', pmAnyFee: 'Any',
    pmPerYear: 'per season', pmFee: 'Annual fee', pmYear: 'year',
    pmSlots: '{n} places left', pmSlots1: '1 place left', pmNoSlots: 'Waiting list',
    pmArea: '{n} ha', pmStands: '{n} stands', pmDetails: 'View details', pmEnquire: 'Send free enquiry',
    pmAbschuss: 'Bag per season', pmCosts: 'Costs', pmDuties: 'Help & duties', pmNeeds: 'Requirements', pmTerm: 'Term', pmTravel: 'Getting there', pmWildbret: 'Venison',
    pmEmpty: 'No season permit matches your filters.',
    pmNote: 'Sample data in this draft. You sign the contract directly with the leaseholder – no prepayment to us.',
    pmFormTitle: 'Season permit enquiry', pmFormIntro: 'We forward your enquiry to the leaseholder. Usually you meet in the area first.',
    pmLicense: 'Hunting licence since (year)', pmMailSubject: 'Season permit enquiry: {t}',
    pmHomeTitle: 'Season permits', pmHomeSub: 'Hunt the same area regularly – for a whole season.', pmHomeAll: 'All season permits →',
    bookingRef: 'Booking reference',

    newsScopeLabel: 'Scope', scopeAll: 'All', scopeNational: 'National', scopeIntl: 'International',
    scopeNationalTip: 'Germany', scopeIntlTip: 'EU, host countries and neighbours',

    trTitle: 'SnorrFox in numbers',
    trVisitors: 'visitors in the last 30 days', trBookings: 'hunts arranged', trRating: 'average rating from {n} hunters', trRecommend: 'would book with us again',
    trSrcVisitors: 'counted without cookies', trSrcBookings: 'confirmed by the hunting area', trSrcReviews: 'only hunters with a confirmed booking', trRecSrc: 'from {n} reviews',
    trAsOf: 'As of {d}. We do not estimate or round numbers up.',
    trSample: 'Sample values – replace with real numbers before launch'
  });
})();
