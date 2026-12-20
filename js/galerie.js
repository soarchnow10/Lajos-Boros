/* Galerie: Filter, Suche, Lightbox mit Zoom. */
(function () {
  var werke = window.WERKE || [];
  var raster = document.getElementById('raster');
  var zahl = document.getElementById('trefferzahl');
  var f = {
    suche: document.getElementById('f-suche'),
    technik: document.getElementById('f-technik'),
    jahrzehnt: document.getElementById('f-jahrzehnt'),
    format: document.getElementById('f-format'),
    status: document.getElementById('f-status')
  };
  var TECHNIK = { oel: 'Öl', aquarell: 'Aquarell' };
  var FORMAT = { gross: 'Großformat', klein: 'Kleinformat' };
  var STATUS = { verfuegbar: 'Verfügbar', verkauft: 'Verkauft', anfrage: 'Auf Anfrage' };
  var sichtbar = [];

  // Jahrzehnte aus den Daten
  var jz = {};
  werke.forEach(function (w) { if (w.jahr) jz[Math.floor(w.jahr / 10) * 10] = true; });
  Object.keys(jz).sort().forEach(function (d) {
    var o = document.createElement('option'); o.value = d; o.textContent = d + 'er'; f.jahrzehnt.appendChild(o);
  });

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function angaben(w) {
    return [w.jahr || 'Jahr unbekannt', w.traeger || TECHNIK[w.technik], w.masse].filter(Boolean).join(' · ');
  }

  function zeichne() {
    var q = f.suche.value.trim().toLowerCase();
    sichtbar = werke.filter(function (w) {
      if (f.technik.value && w.technik !== f.technik.value) return false;
      if (f.format.value && w.format !== f.format.value) return false;
      if (f.status.value && w.status !== f.status.value) return false;
      if (f.jahrzehnt.value && (!w.jahr || Math.floor(w.jahr / 10) * 10 !== +f.jahrzehnt.value)) return false;
      if (q) {
        var text = [w.titel, w.jahr, w.traeger, TECHNIK[w.technik], FORMAT[w.format], STATUS[w.status]].join(' ').toLowerCase();
        if (text.indexOf(q) === -1) return false;
      }
      return true;
    });
    zahl.textContent = sichtbar.length === 1 ? '1 Werk' : sichtbar.length + ' Werke';
    if (!sichtbar.length) {
      raster.innerHTML = '<p class="keine-treffer">Keine Werke gefunden. Bitte Filter ändern oder zurücksetzen.</p>';
      return;
    }
    raster.innerHTML = sichtbar.map(function (w, i) {
      var bild = w.bild
        ? '<div class="werk-bild"><img src="' + esc(w.bild) + '" alt="' + esc(w.alt) + '" loading="lazy"></div>'
        : '<div class="werk-bild platzhalter">Platzhalter<br>Werkfoto folgt</div>';
      return '<figure class="werk" tabindex="0" role="button" aria-label="' + esc(w.titel) + ' öffnen" data-i="' + i + '">' + bild +
        '<figcaption><div class="titel">' + esc(w.titel) + '</div><div class="angaben">' + esc(angaben(w)) + '</div>' +
        '<span class="status ' + w.status + '">' + STATUS[w.status] + '</span></figcaption></figure>';
    }).join('');
  }

  Object.keys(f).forEach(function (k) { f[k].addEventListener(k === 'suche' ? 'input' : 'change', zeichne); });
  document.getElementById('f-zuruecksetzen').addEventListener('click', function () {
    Object.keys(f).forEach(function (k) { f[k].value = ''; }); zeichne(); f.suche.focus();
  });

  // Lightbox
  var lb = document.getElementById('lightbox');
  var buehne = lb.querySelector('.lb-buehne');
  var info = lb.querySelector('.lb-info');
  var aktuell = 0, zuletzt = null;

  function oeffne(i) {
    aktuell = (i + sichtbar.length) % sichtbar.length;
    var w = sichtbar[aktuell];
    buehne.classList.remove('gezoomt');
    var img = buehne.querySelector('img');
    if (w.bild) { img.src = w.bild; img.alt = w.alt; img.style.display = ''; }
    else { img.removeAttribute('src'); img.alt = ''; img.style.display = 'none'; }
    var anfrage = 'kontakt.html?werk=' + encodeURIComponent(w.titel + (w.jahr ? ' (' + w.jahr + ')' : ''));
    var url = encodeURIComponent(location.href.split('#')[0] + '#' + w.id);
    info.innerHTML =
      '<p class="ueberzeile">Werk ' + (aktuell + 1) + ' von ' + sichtbar.length + '</p>' +
      '<h2 id="lb-titel">' + esc(w.titel) + '</h2>' +
      '<span class="status ' + w.status + '">' + STATUS[w.status] + '</span>' +
      '<dl><dt>Jahr</dt><dd>' + esc(w.jahr || '–') + '</dd><dt>Technik</dt><dd>' + esc(w.traeger || TECHNIK[w.technik]) + '</dd>' +
      '<dt>Maße</dt><dd>' + esc(w.masse || '–') + '</dd><dt>Format</dt><dd>' + FORMAT[w.format] + '</dd></dl>' +
      (w.offen ? '<p class="entwurf">' + esc(w.offen) + '</p>' : '') +
      (w.platzhalter ? '<p class="entwurf">Platzhalter für den Entwurf, wird durch ein echtes Werk ersetzt.</p>' : '') +
      '<p style="font-size:.9rem;color:#6b6b6b">Preise auf Anfrage.</p>' +
      '<a class="knopf voll" href="' + anfrage + '">Dieses Werk anfragen</a>' +
      '<div class="teilen"><span>Teilen:</span>' +
      '<a href="https://www.facebook.com/sharer/sharer.php?u=' + url + '" target="_blank" rel="noopener">Facebook</a>' +
      '<a href="https://pinterest.com/pin/create/button/?url=' + url + '" target="_blank" rel="noopener">Pinterest</a>' +
      '<a href="https://twitter.com/intent/tweet?url=' + url + '" target="_blank" rel="noopener">X / Twitter</a></div>' +
      '<p style="margin-top:2rem"><a href="#" class="lb-zurueck-link">← Zurück zur Galerie</a></p>';
    info.querySelector('.lb-zurueck-link').addEventListener('click', function (e) { e.preventDefault(); schliesse(); });
    if (!lb.classList.contains('offen')) {
      zuletzt = document.activeElement;
      lb.classList.add('offen');
      document.body.style.overflow = 'hidden';
      lb.querySelector('.lb-schliessen').focus();
    }
  }
  function schliesse() {
    lb.classList.remove('offen');
    document.body.style.overflow = '';
    if (zuletzt) zuletzt.focus();
  }

  raster.addEventListener('click', function (e) {
    var el = e.target.closest('.werk'); if (el) oeffne(+el.getAttribute('data-i'));
  });
  raster.addEventListener('keydown', function (e) {
    var el = e.target.closest('.werk');
    if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); oeffne(+el.getAttribute('data-i')); }
  });
  buehne.addEventListener('click', function (e) {
    if (e.target.tagName !== 'IMG') return;
    var r = e.target.getBoundingClientRect();
    e.target.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%';
    buehne.classList.toggle('gezoomt');
  });
  lb.querySelector('.lb-schliessen').addEventListener('click', schliesse);
  lb.querySelector('.lb-pfeil.zurueck').addEventListener('click', function () { oeffne(aktuell - 1); });
  lb.querySelector('.lb-pfeil.vor').addEventListener('click', function () { oeffne(aktuell + 1); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('offen')) return;
    if (e.key === 'Escape') schliesse();
    if (e.key === 'ArrowLeft') oeffne(aktuell - 1);
    if (e.key === 'ArrowRight') oeffne(aktuell + 1);
  });

  zeichne();
})();
