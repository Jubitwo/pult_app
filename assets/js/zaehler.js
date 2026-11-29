/*
 * Besucherzähler für pult-app.de (GoatCounter, ohne Cookies)
 *
 * Schickt pro Seitenaufruf eine einzige Anfrage an GoatCounter:
 * Seitenpfad, Seitentitel, Herkunftsseite und Bildschirmgröße.
 * Es werden keine Cookies, kein localStorage und keine IDs gesetzt.
 * Bei lokaler Vorschau (localhost) wird nichts gezählt.
 *
 * Code ändern: nur GOATCOUNTER_CODE anpassen
 * (Auswertung dann unter https://<code>.goatcounter.com).
 */
(function () {
  "use strict";

  var GOATCOUNTER_CODE = "pult";
  var NUR_AUF_DOMAIN = "pult-app.de";

  try {
    var host = window.location.hostname.replace(/^www\./, "");
    if (host !== NUR_AUF_DOMAIN) return;

    var params = new URLSearchParams();
    params.set("p", window.location.pathname || "/");
    params.set("t", document.title || "");
    params.set("r", document.referrer || "");
    params.set(
      "s",
      [window.screen.width, window.screen.height, window.devicePixelRatio || 1].join(",")
    );
    if (window.location.search) params.set("q", window.location.search);
    if (navigator.webdriver) params.set("b", "153");
    params.set("rnd", Math.random().toString(36).slice(2));

    var url = "https://" + GOATCOUNTER_CODE + ".goatcounter.com/count?" + params.toString();
    var img = new Image(1, 1);
    img.referrerPolicy = "no-referrer-when-downgrade";
    img.src = url;
  } catch (e) {
    /* Zählen ist nie wichtiger als die Seite selbst – Fehler still ignorieren. */
  }
})();
