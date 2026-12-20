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
      '<div class="entwurf-band">Entwurf – nicht öffentlich. Gelb markierte Stellen sind offen.</div>' +
      '<header class="kopf"><div class="container">' +
      '<a class="marke" href="index.html"><img src="assets/logo/lb-pinsel-dunkel.png" alt="Signet Lajos Boros">' +
      '<span>Lajos Boros<small>1928 – 2011</small></span></a>' +
      '<button class="menue-knopf" aria-expanded="false" aria-controls="navigation">Menü</button>' +
      '<nav class="navigation" id="navigation" aria-label="Hauptmenü"><ul class="menue">' +
      haupt.map(link).join('') +
      '<li class="mehr"><button aria-expanded="false">Mehr ▾</button><ul class="untermenue">' +
      mehr.map(link).join('') + '</ul></li></ul></nav>' +
      '<div class="sprachen" role="group" aria-label="Sprache">' +
      sprachen.map(function (s) {
        return '<button type="button" lang="' + s[0] + '" title="' + s[2] + '" aria-pressed="' + (s[0] === 'de') + '" data-lang="' + s[0] + '">' + s[1] + '</button>';
      }).join('') +
      '</div></div></header>';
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

  // Mobiles Menü
  var k = document.querySelector('.kopf');
  var mk = document.querySelector('.menue-knopf');
  if (mk) mk.addEventListener('click', function () {
    var offen = k.classList.toggle('offen');
    mk.setAttribute('aria-expanded', offen);
    mk.textContent = offen ? 'Schließen' : 'Menü';
  });
  var mehrKnopf = document.querySelector('.mehr > button');
  if (mehrKnopf) {
    mehrKnopf.addEventListener('click', function () {
      var li = mehrKnopf.parentNode;
      mehrKnopf.setAttribute('aria-expanded', li.classList.toggle('offen'));
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.mehr')) { mehrKnopf.parentNode.classList.remove('offen'); mehrKnopf.setAttribute('aria-expanded', 'false'); }
    });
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
