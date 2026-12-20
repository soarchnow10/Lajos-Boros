/* Werkliste der Galerie.
   Später aus einer Tabelle füllen (Titel, Jahr, Technik, Maße, Format, Status, Bilddatei).
   Felder:
     technik: "oel" | "aquarell"
     format:  "gross" | "klein"
     status:  "verfuegbar" | "verkauft" | "anfrage"
     bild:    Pfad zum Foto; leer = Platzhalter
     offen:   Hinweis auf fehlende/unsichere Angaben (nur im Entwurf sichtbar) */
window.WERKE = [
  {
    id: 'w-314', titel: 'Ohne Titel', jahr: 1994, technik: 'oel', traeger: 'Öl auf Leinwand',
    masse: '', format: 'gross', status: 'anfrage', bild: 'assets/img/werk-314-1994.jpg',
    alt: 'Abstraktes Gemälde mit vertikalen Pinselbahnen in Blau, Gelb, Rosa und Grün',
    offen: 'Titel und Maße fehlen. Bitte prüfen: Leinwand? Jahr 1994 stammt nur aus dem Dateinamen (…-314-1994).'
  },
  {
    id: 'w-atelier', titel: 'Ohne Titel (Atelieraufnahme)', jahr: null, technik: 'oel', traeger: 'Öl',
    masse: '', format: 'gross', status: 'anfrage', bild: 'assets/img/lajos-boros-atelier.jpg',
    alt: 'Lajos Boros vor einem Gemälde in Grün, Violett und Braun auf der Staffelei',
    offen: 'Das Bild auf der Staffelei als eigenes Werkfoto ergänzen; Angaben fehlen.'
  },
  {
    id: 'w-aquarell-1993', titel: 'Ohne Titel', jahr: 1993, technik: 'aquarell', traeger: 'Aquarell auf Papier',
    masse: '', format: 'klein', status: 'anfrage', bild: 'assets/img/werk-aquarell-1993.jpg',
    alt: 'Abstraktes Aquarell: dunkle, waagerechte und senkrechte Pinselbalken um eine runde Form auf orange-gelbem Grund',
    offen: 'Titel und Maße fehlen. Jahr 1993 nur aus der Signatur gelesen, bitte prüfen. Foto hinter Glas mit Spiegelung, besser neu fotografieren.'
  }
];

/* Platzhalter, damit Filter und Raster im Entwurf sichtbar sind. Werden durch echte Werke ersetzt. */
(function () {
  var muster = [
    ['oel', 1958, 'gross', 'verkauft'], ['aquarell', 1966, 'klein', 'verfuegbar'],
    ['oel', 1972, 'gross', 'verfuegbar'], ['oel', 1978, 'gross', 'anfrage'],
    ['aquarell', 1983, 'klein', 'verfuegbar'], ['oel', 1986, 'gross', 'verkauft'],
    ['aquarell', 1991, 'klein', 'anfrage'], ['oel', 1999, 'klein', 'verfuegbar'],
    ['oel', 2004, 'gross', 'verfuegbar'], ['aquarell', 2008, 'klein', 'verkauft']
  ];
  muster.forEach(function (m, i) {
    window.WERKE.push({
      id: 'platzhalter-' + (i + 1), titel: 'Platzhalter ' + (i + 1), jahr: m[1], technik: m[0],
      traeger: m[0] === 'oel' ? 'Öl auf Leinwand' : 'Aquarell auf Papier', masse: '',
      format: m[2], status: m[3], bild: '', alt: '', platzhalter: true
    });
  });
})();
