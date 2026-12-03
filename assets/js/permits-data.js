/* SnorrFox – Begehungsscheine / Dauerjagd (BEISPIELDATEN)
 * Ein Begehungsschein erlaubt das Jagen in einem fremden Revier für eine feste Zeit (meist ein Jagdjahr).
 * fee = Jahresbeitrag in €, slots = freie Plätze, ha = Reviergröße, stands = Ansitzeinrichtungen. */
window.RR = window.RR || {};

RR.PERMITS = [
  {
    id: 'p1', land: 'Deutschland', region: 'Brandenburg · Uckermark', art: 'Ansitzjagd',
    wild: ['Schwarzwild', 'Rehwild', 'Damwild'], ha: 850, stands: 14, fee: 1800, slots: 2,
    img: 'keiler', gallery: ['keiler', 'rehbock-heide', 'schwarzwild-winter'],
    de: {
      title: 'Begehungsschein Uckermark', alt: 'Keiler im Buchenwald',
      text: 'Waldrevier mit Feldkanten und Bruchwiesen. Du bekommst einen festen Pirschbezirk mit eigenen Kanzeln und Kirrungen.',
      term: '1 Jagdjahr, Verlängerung möglich', travel: 'ca. 1,5 h ab Berlin',
      abschuss: ['Schwarzwild: frei, außer führende Bachen', 'Rehwild: 2 Böcke und 4 Stück weibliches Wild oder Kitze', 'Damwild: 2 Stück Kahlwild', 'Raubwild: frei'],
      costs: ['Jahresbeitrag 1.800 €, fällig zu Beginn des Jagdjahres', 'Damhirsch über den Abschuss hinaus nach Preisliste des Pächters', 'Keine Beteiligung am Wildschaden'],
      wildbret: 'Darfst du behalten. Sauen nur nach Trichinenuntersuchung (ca. 10 € je Stück).',
      duties: ['Etwa 4 Arbeitseinsätze im Jahr (Hochsitze, Kirrungen)', 'Teilnahme an der Drückjagd im November erwünscht'],
      needs: ['Gültiger Jahresjagdschein', 'Jagdhaftpflichtversicherung', 'Schießnachweis', 'Wohnort möglichst nicht weiter als 2 h entfernt']
    },
    en: {
      title: 'Season permit Uckermark', alt: 'Wild boar in a beech forest',
      text: 'Forest area with field edges and wet meadows. You get your own stalking zone with stands and bait sites.',
      term: '1 hunting year, can be extended', travel: 'approx. 1.5 h from Berlin',
      abschuss: ['Wild boar: unlimited, except sows with young', 'Roe deer: 2 bucks and 4 does or fawns', 'Fallow deer: 2 antlerless', 'Predators: unlimited'],
      costs: ['Annual fee €1,800, due at the start of the hunting year', 'Fallow bucks beyond the agreed bag according to the price list', 'No share in crop damage'],
      wildbret: 'You keep it. Boar only after a trichinella test (approx. €10 each).',
      duties: ['About 4 work days per year (stands, bait sites)', 'Joining the driven hunt in November is welcome'],
      needs: ['Valid annual German hunting licence', 'Hunting liability insurance', 'Shooting certificate', 'Ideally living no more than 2 h away']
    }
  },
  {
    id: 'p2', land: 'Deutschland', region: 'Baden-Württemberg · Schwäbische Alb', art: 'Ansitzjagd',
    wild: ['Rehwild', 'Schwarzwild', 'Fuchs'], ha: 420, stands: 9, fee: 1200, slots: 1,
    img: 'rehbock-wiese', gallery: ['rehbock-wiese', 'ricke', 'fuchs'],
    de: {
      title: 'Rehwild-Begehungsschein Schwäbische Alb', alt: 'Rehbock im hohen Gras',
      text: 'Kleines, gut eingerichtetes Feld-Wald-Revier. Schwerpunkt Rehwild, dazu Sauen im Herbst und Fuchs im Winter.',
      term: '1 Jagdjahr, Verlängerung möglich', travel: 'ca. 1 h ab Stuttgart',
      abschuss: ['Rehwild: 1 Bock und 3 Stück weibliches Wild oder Kitze', 'Schwarzwild: frei, außer führende Bachen', 'Fuchs: frei'],
      costs: ['Jahresbeitrag 1.200 €', 'Anteil am Wildschaden: pauschal 150 € im Jahr', 'Zweiter Bock gegen 250 €'],
      wildbret: 'Rehwild zum Wildbretpreis des Reviers (ca. 8 €/kg), Sauen darfst du behalten.',
      duties: ['Kirrungen mitbetreuen', 'Etwa 3 Arbeitseinsätze im Jahr'],
      needs: ['Gültiger Jahresjagdschein', 'Jagdhaftpflichtversicherung', 'Brauchbarer Hund von Vorteil, kein Muss']
    },
    en: {
      title: 'Roe deer season permit, Swabian Jura', alt: 'Roe buck in tall grass',
      text: 'Small, well-equipped field and forest area. Focus on roe deer, plus boar in autumn and fox in winter.',
      term: '1 hunting year, can be extended', travel: 'approx. 1 h from Stuttgart',
      abschuss: ['Roe deer: 1 buck and 3 does or fawns', 'Wild boar: unlimited, except sows with young', 'Fox: unlimited'],
      costs: ['Annual fee €1,200', 'Share in crop damage: flat €150 per year', 'Second buck for €250'],
      wildbret: 'Roe venison at the area’s price (approx. €8/kg), you keep the boar.',
      duties: ['Help looking after bait sites', 'About 3 work days per year'],
      needs: ['Valid annual German hunting licence', 'Hunting liability insurance', 'A trained dog helps but is not required']
    }
  },
  {
    id: 'p3', land: 'Deutschland', region: 'Mecklenburg-Vorpommern', art: 'Ansitzjagd',
    wild: ['Rotwild', 'Schwarzwild', 'Damwild'], ha: 1600, stands: 22, fee: 3400, slots: 1,
    img: 'rothirsch-portrait', gallery: ['rothirsch-portrait', 'rothirsch-lauf', 'schwarzwild-winter'],
    de: {
      title: 'Hochwildrevier Mecklenburg, Jahresabschuss', alt: 'Kapitaler Rothirsch',
      text: 'Großes Waldrevier mit gutem Rotwildbestand. Jagd vom Ansitz, im Herbst zusätzlich Drückjagden.',
      term: '1 Jagdjahr, danach jährlich', travel: 'ca. 2 h ab Hamburg',
      abschuss: ['Rotwild: 3 Stück Kahlwild und 1 junger Hirsch', 'Damwild: 2 Stück Kahlwild', 'Schwarzwild: frei, außer führende Bachen'],
      costs: ['Jahresbeitrag 3.400 €', 'Hirsch nach Geweihgewicht laut Preisliste, nur wenn erlegt', 'Keine Beteiligung am Wildschaden'],
      wildbret: 'Rot- und Damwild gehen an den Wildhändler des Reviers, Sauen darfst du behalten.',
      duties: ['Teilnahme an 2 Drückjagden im Herbst', 'Hilfe beim Hochsitzbau im Frühjahr'],
      needs: ['Jahresjagdschein seit mindestens 3 Jahren', 'Jagdhaftpflichtversicherung', 'Schießnachweis auf bewegtes Ziel']
    },
    en: {
      title: 'Red deer area Mecklenburg, annual bag', alt: 'Mature red stag',
      text: 'Large forest area with a good red deer population. Hunting from stands, plus driven hunts in autumn.',
      term: '1 hunting year, then annually', travel: 'approx. 2 h from Hamburg',
      abschuss: ['Red deer: 3 antlerless and 1 young stag', 'Fallow deer: 2 antlerless', 'Wild boar: unlimited, except sows with young'],
      costs: ['Annual fee €3,400', 'Stag charged by antler weight according to the price list, only if shot', 'No share in crop damage'],
      wildbret: 'Red and fallow deer go to the area’s game dealer, you keep the boar.',
      duties: ['Join 2 driven hunts in autumn', 'Help building stands in spring'],
      needs: ['Annual hunting licence for at least 3 years', 'Hunting liability insurance', 'Moving-target shooting certificate']
    }
  },
  {
    id: 'p4', land: 'Österreich', region: 'Niederösterreich · Waldviertel', art: 'Pirschjagd',
    wild: ['Rehwild', 'Schwarzwild'], ha: 700, stands: 12, fee: 2200, slots: 2,
    img: 'rehbock-heide', gallery: ['rehbock-heide', 'keiler-winter', 'ricke'],
    de: {
      title: 'Jahresabschuss Waldviertel', alt: 'Rehbock in der Heide',
      text: 'Ruhiges Wald-Wiesen-Revier mit Pirschsteigen. Ein Jagdleiter vor Ort zeigt dir das Revier.',
      term: '1 Jahr, Verlängerung möglich', travel: 'ca. 1,5 h ab Linz, 2 h ab Wien',
      abschuss: ['Rehwild: 2 Böcke und 3 Stück weibliches Wild oder Kitze', 'Schwarzwild: frei'],
      costs: ['Jahresbeitrag 2.200 €', 'Jagdgastkarte für Niederösterreich (Gebühr der Behörde)', 'Bock mit über 350 g Gehörn gegen Aufpreis nach Preisliste'],
      wildbret: 'Darfst du zum Revierpreis übernehmen.',
      duties: ['Revierbegang mit dem Jagdleiter vor dem ersten Ansitz', 'Mithilfe bei der Winterfütterung'],
      needs: ['Gültiger Jagdschein aus Deutschland', 'Jagdgastkarte für Niederösterreich – wir helfen beim Antrag', 'Jagdhaftpflichtversicherung']
    },
    en: {
      title: 'Annual bag Waldviertel', alt: 'Roe buck on the heath',
      text: 'Quiet forest and meadow area with stalking paths. A local hunt master shows you around.',
      term: '1 year, can be extended', travel: 'approx. 1.5 h from Linz, 2 h from Vienna',
      abschuss: ['Roe deer: 2 bucks and 3 does or fawns', 'Wild boar: unlimited'],
      costs: ['Annual fee €2,200', 'Guest hunting card for Lower Austria (authority fee)', 'Bucks over 350 g antlers at extra cost according to the price list'],
      wildbret: 'You can buy it at the area’s price.',
      duties: ['Walk the area with the hunt master before your first hunt', 'Help with winter feeding'],
      needs: ['Valid German hunting licence', 'Guest hunting card for Lower Austria – we help with the application', 'Hunting liability insurance']
    }
  }
];

/* Flaggen für Deutschland und Österreich ergänzen (icons.js kennt nur PL, HU, CZ) */
(function () {
  var base = RR.flag;
  var extra = {
    'Deutschland': [['#000000', 0, 8], ['#DD0000', 8, 8], ['#FFCE00', 16, 8]],
    'Österreich': [['#C8102E', 0, 8], ['#FFFFFF', 8, 8], ['#C8102E', 16, 8]]
  };
  RR.flag = function (land, size) {
    var bands = extra[land];
    if (!bands) return base ? base(land, size) : null;
    var NS = 'http://www.w3.org/2000/svg', w = size || 22, svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 36 24'); svg.setAttribute('width', String(w)); svg.setAttribute('height', String(Math.round(w * 2 / 3)));
    svg.setAttribute('class', 'flag'); svg.setAttribute('aria-hidden', 'true');
    bands.forEach(function (b) {
      var r = document.createElementNS(NS, 'rect');
      r.setAttribute('x', '0'); r.setAttribute('y', String(b[1])); r.setAttribute('width', '36'); r.setAttribute('height', String(b[2])); r.setAttribute('fill', b[0]);
      svg.appendChild(r);
    });
    return svg;
  };
})();
