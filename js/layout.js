/* Gemeinsame Kopf- und Fußzeile für alle Seiten des Entwurfs.
   Im Divi-Nachbau übernimmt das der Theme Builder (Header/Footer-Vorlage). */
(function () {
  var seite = document.body.getAttribute('data-seite') || '';

  var haupt = [
    ['index.html', 'Start', 'start'],
    ['biographie.html', 'Biographie', 'biographie'],
    ['galerie.html', 'Galerie', 'galerie'],
    ['ausstellungen.html', 'Ausstellungen', 'ausstellungen'],
    ['events.html', 'Events', 'events'],
    ['kontakt.html', 'Verkauf & Kontakt', 'kontakt']
  ];
  var mehr = [
    ['publikationen.html', 'Publikationen', 'publikationen'],
    ['buecher.html', 'Bücher', 'buecher'],
    ['presse.html', 'Presse', 'presse'],
    ['gaestebuch.html', 'Gästebuch', 'gaestebuch']
  ];
  var sprachen = [
    ['de', 'DE', 'Deutsch'],
    ['en', 'EN', 'English'],
    ['fr', 'FR', 'Français'],
    ['hu', 'HU', 'Magyar'],
    ['ro', 'RO', 'Română']
  ];
  var hinweise = {
    en: 'The English version is in preparation.',
    fr: 'La version française est en préparation.',
    hu: 'A magyar változat előkészületben van.',
    ro: 'Versiunea în limba română este în pregătire.'
  };

  function link(e) {
    var aktiv = e[2] === seite ? ' aria-current="page"' : '';
    return '<li><a href="' + e[0] + '"' + aktiv + '>' + e[1] + '</a></li>';
  }

  var kopf = document.getElementById('kopf');
  if (kopf) {
    kopf.outerHTML =
      '<header class="kopf"><div class="container">' +
      '<a class="marke" href="index.html">' +
      '<img class="signet-dunkel" src="assets/logo/lb-pinsel-dunkel.png" alt="Signet Lajos Boros">' +
      '<img class="signet-hell" src="assets/logo/lb-pinsel-hell.png" alt="" aria-hidden="true">' +
      '<span>Lajos Boros<small>1928 – 2011</small></span></a>' +
      '<button class="menue-knopf" type="button" aria-label="Menü öffnen" aria-expanded="false" aria-controls="navigation">' +
      '<span></span><span></span><span></span></button>' +
      '<nav class="navigation" id="navigation" aria-label="Hauptmenü"><ul class="menue">' +
      haupt.concat(mehr).map(link).join('') + '</ul>' +
      '<div class="sprachen" role="group" aria-label="Sprache">' +
      sprachen.map(function (s) {
        return '<button type="button" lang="' + s[0] + '" title="' + s[2] + '" aria-pressed="' + (s[0] === 'de') + '" data-lang="' + s[0] + '">' + s[1] + '</button>';
      }).join('') +
      '</div></nav></div></header>' +
      '<div class="entwurf-band">Entwurf – noch in Arbeit. Gelb markierte Stellen sind offen.</div>';
  }

  var fuss = document.getElementById('fuss');
  if (fuss) {
    fuss.outerHTML =
      '<footer class="fuss"><div class="container"><div class="fuss-raster">' +
      '<div class="fuss-marke"><img src="assets/logo/lb-pinsel-hell.png" alt=""><p>Das künstlerische Vermächtnis von Lajos Boros, bewahrt von seiner Familie.</p></div>' +
      '<div><h3>Werk</h3><ul>' + haupt.slice(1, 5).map(link).join('') + '</ul></div>' +
      '<div><h3>Archiv</h3><ul>' + mehr.map(link).join('') + '</ul></div>' +
      '<div class="newsletter"><h3>Newsletter</h3><p>Neue Werke, Ausstellungen und Termine – etwa viermal im Jahr.</p>' +
      '<form class="newsletter-form" novalidate><label class="sr-only" for="nl-fuss">E-Mail-Adresse</label>' +
      '<input id="nl-fuss" type="email" placeholder="Ihre E-Mail-Adresse" required>' +
      '<button class="knopf" type="submit">Anmelden</button></form>' +
      '<p class="formular-meldung" aria-live="polite"></p></div>' +
      '</div><div class="fuss-unten"><span>© Erben Lajos Boros</span>' +
      '<span><a href="impressum.html">Impressum</a> · <a href="datenschutz.html">Datenschutz</a> · <a href="kontakt.html">Kontakt</a></span></div>' +
      '</div></footer><div class="toast" role="status" aria-live="polite"></div>';
  }

  // Burger-Menü
  var k = document.querySelector('.kopf');
  var mk = document.querySelector('.menue-knopf');
  function setzeMenue(offen) {
    k.classList.toggle('offen', offen);
    mk.setAttribute('aria-expanded', offen);
    mk.setAttribute('aria-label', offen ? 'Menü schließen' : 'Menü öffnen');
  }
  if (mk) {
    mk.addEventListener('click', function () { setzeMenue(!k.classList.contains('offen')); });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.navigation, .menue-knopf')) setzeMenue(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && k.classList.contains('offen')) { setzeMenue(false); mk.focus(); }
    });
  }

  // Kopf: über dem Titelbild groß, beim Scrollen klein
  if (k) {
    var pruefeScroll = function () { k.classList.toggle('klein', window.scrollY > 40); };
    window.addEventListener('scroll', pruefeScroll, { passive: true });
    pruefeScroll();
  }

  // Hinweis-Toast
  var toastZeit;
  window.zeigeHinweis = function (text) {
    var t = document.querySelector('.toast');
    if (!t) return;
    t.textContent = text;
    t.classList.add('sichtbar');
    clearTimeout(toastZeit);
    toastZeit = setTimeout(function () { t.classList.remove('sichtbar'); }, 3200);
  };

  // Sprachumschalter (vorbereitet, Übersetzungen folgen)
  document.querySelectorAll('.sprachen button').forEach(function (b) {
    b.addEventListener('click', function () {
      var l = b.getAttribute('data-lang');
      if (l !== 'de') window.zeigeHinweis(hinweise[l]);
    });
  });

  // Newsletter: im Entwurf ohne Funktion
  document.querySelectorAll('.newsletter-form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var feld = f.querySelector('input[type=email]');
      var meldung = f.parentNode.querySelector('.formular-meldung');
      if (!feld.value || !feld.checkValidity()) {
        meldung.textContent = 'Bitte eine gültige E-Mail-Adresse eingeben.';
        feld.focus();
        return;
      }
      meldung.textContent = 'Entwurf: Die Anmeldung (mit Bestätigungs-E-Mail) wird in WordPress eingerichtet.';
    });
  });

  // YouTube erst nach Klick laden (Datenschutz)
  var vk = document.querySelector('.video-start');
  if (vk) vk.addEventListener('click', function () {
    var box = document.querySelector('.hero-medium');
    var id = vk.getAttribute('data-video');
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
    f.title = 'Video über Lajos Boros';
    f.allow = 'autoplay; encrypted-media; picture-in-picture';
    f.allowFullscreen = true;
    box.appendChild(f);
    document.querySelector('.hero-text').style.display = 'none';
  });
})();
