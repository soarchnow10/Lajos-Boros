# Lajos-Boros

HTML-Entwurf der Webseite für den Maler Lajos Boros (1928–2011). Er dient als Vorlage für den späteren Aufbau in WordPress mit Divi 5 (lajosboros.art).

## Ansehen

```powershell
powershell -ExecutionPolicy Bypass -File .\vorschau.ps1
```

Danach im Browser öffnen: http://127.0.0.1:8080/

## Aufbau

| Pfad | Inhalt |
|---|---|
| `index.html` … `datenschutz.html` | Die Seiten (Start, Biographie, Galerie, Kontakt und weitere) |
| `css/style.css` | Farben, Schriften, Layout |
| `js/layout.js` | Gemeinsame Kopf- und Fußzeile, Sprachumschalter, Video erst nach Klick |
| `js/werke.js` | Werkliste der Galerie (hier neue Werke eintragen) |
| `js/galerie.js` | Filter, Suche, Großansicht mit Zoom |
| `assets/` | Fotos und Logos |

Gelb markierte Stellen im Entwurf sind offene Punkte.
