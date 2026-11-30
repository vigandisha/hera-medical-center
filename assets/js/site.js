/* Hera Medical Center — shared header/footer, language switch, menu, forms. No dependencies. */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  /* ---------------- Clinic details live in assets/js/clinic.js (editable in edit mode) ---------------- */
  var CLINIC = window.HERA_CLINIC || {};
  ["whatsapp", "email", "instagram", "facebook", "youtube", "tiktok"].forEach(function (k) { if (!CLINIC[k]) CLINIC[k] = null; });

  var LANG_KEY = "hera-lang";
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
  };

  function t(sq, en) { return '<span class="sq">' + sq + '</span><span class="en">' + en + "</span>"; }
  function ph(sq, en) { return '<span class="ph">' + t(sq, en) + "</span>"; }

  /* ---------------- Icon sprite ---------------- */
  var SPRITE =
    '<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">' +
    '<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-arrow-ur" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 8h16M4 16h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 11v6M12 7.5v.01" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-alert" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v6M12 16.5v.01" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 4h3.5l1.6 4.2-2.1 1.4a11 11 0 0 0 6.4 6.4l1.4-2.1L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 0 1 5 4Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-wa" viewBox="0 0 24 24"><path d="M4 20l1.2-3.9A8.5 8.5 0 1 1 8.4 19L4 20Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 8.8c.2 2.8 3.2 5.8 6 6l1-1.4-1.9-1-1 .9c-1-.4-2-1.4-2.4-2.4l.9-1-1-1.9L9 8.8Z" fill="currentColor"/></symbol>' +
    '<symbol id="i-mail" viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m4.5 7 7.5 6 7.5-6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>' +
    '<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-ig" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/></symbol>' +
    '<symbol id="i-yt" viewBox="0 0 24 24"><rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 9.2v5.6l4.8-2.8Z" fill="currentColor"/></symbol>' +
    '<symbol id="i-tt" viewBox="0 0 24 24"><path d="M14 3.5v11.2a3.3 3.3 0 1 1-3.3-3.3M14 3.5c.4 2.6 2.2 4.4 4.8 4.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-fb" viewBox="0 0 24 24"><path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V9a.5.5 0 0 1 .5-.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-plane" viewBox="0 0 24 24"><path d="M21 4 3 11l6.5 2.5L12 20l3-5.5L21 4Z M9.5 13.5 21 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4.5 20.5c1-4 4-6 7.5-6s6.5 2 7.5 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-tooth" viewBox="0 0 24 24"><path d="M7.5 3.5c-2.5 0-4 2-4 4.5 0 2.4 1 4 1.6 6 .6 2 .8 6.5 2.6 6.5 1.7 0 1.5-4.5 2.6-5.6.4-.4 1-.4 1.4 0 1.1 1.1.9 5.6 2.6 5.6 1.8 0 2-4.5 2.6-6.5.6-2 1.6-3.6 1.6-6 0-2.5-1.5-4.5-4-4.5-1.7 0-2.6 1-4.5 1s-2.8-1-4.5-1Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3.5 5 6v5.5c0 4.4 3 7.7 7 9 4-1.3 7-4.6 7-9V6l-7-2.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m9 12 2.2 2.2L15.5 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-fill" viewBox="0 0 24 24"><path d="M7.5 3.5c-2.5 0-4 2-4 4.5 0 2.4 1 4 1.6 6 .6 2 .8 6.5 2.6 6.5 1.7 0 1.5-4.5 2.6-5.6.4-.4 1-.4 1.4 0 1.1 1.1.9 5.6 2.6 5.6 1.8 0 2-4.5 2.6-6.5.6-2 1.6-3.6 1.6-6 0-2.5-1.5-4.5-4-4.5-1.7 0-2.6 1-4.5 1s-2.8-1-4.5-1Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M10 8.5h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-sparkle" viewBox="0 0 24 24"><path d="M12 3.5c.6 4 2.4 5.9 6.5 6.5-4.1.6-5.9 2.5-6.5 6.5-.6-4-2.4-5.9-6.5-6.5 4.1-.6 5.9-2.5 6.5-6.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M18.5 15.5c.3 1.8 1 2.6 2.5 3-1.5.3-2.2 1.1-2.5 3-.3-1.9-1-2.7-2.5-3 1.5-.4 2.2-1.2 2.5-3Z" fill="currentColor"/></symbol>' +
    '<symbol id="i-align" viewBox="0 0 24 24"><path d="M3 9.5c3 2 15 2 18 0M3 14.5c3-2 15-2 18 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><rect x="6" y="8.6" width="2.6" height="2.6" rx=".6" fill="currentColor"/><rect x="10.7" y="9.4" width="2.6" height="2.6" rx=".6" fill="currentColor"/><rect x="15.4" y="8.6" width="2.6" height="2.6" rx=".6" fill="currentColor"/></symbol>' +
    '<symbol id="i-implant" viewBox="0 0 24 24"><path d="M7 3.5h10l-1 4H8l-1-4Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 9.5h6M9.5 12.5h5M10 15.5h4M10.5 18.5h3M12 7.5v13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-child" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8.5 14c1.8 2.2 5.2 2.2 7 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="9.2" cy="10" r="1" fill="currentColor"/><circle cx="14.8" cy="10" r="1" fill="currentColor"/></symbol>' +
    '<symbol id="i-wave" viewBox="0 0 24 24"><path d="M3 12h2.5l2-5 3 11 3-14 3 11 2-3H21" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-chat" viewBox="0 0 24 24"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17A2 2 0 0 1 4 15V6.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 9.5h17M8 3v4M16 3v4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-file" viewBox="0 0 24 24"><path d="M6.5 3.5h7l4.5 4.5v12.5h-11.5Z M13.5 3.5V8H18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 13h6M9 16.5h4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-image" viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="9" cy="9.5" r="1.8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></symbol>' +
    // Treatment icons (Dentistry page)
    '<symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m15 15 5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-brush" viewBox="0 0 24 24"><path d="M4 20 13 11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><rect x="12.2" y="5.2" width="8" height="4.4" rx="1.2" transform="rotate(-45 16.2 7.4)" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M14.6 3.6 13.2 2.2M17.4 3.4l.4-1.9M19.5 5.5l1.9-.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-root" viewBox="0 0 24 24"><path d="M7.5 3.5c-2.5 0-4 2-4 4.5 0 2.4 1 4 1.6 6 .6 2 .8 6.5 2.6 6.5 1.7 0 1.5-4.5 2.6-5.6.4-.4 1-.4 1.4 0 1.1 1.1.9 5.6 2.6 5.6 1.8 0 2-4.5 2.6-6.5.6-2 1.6-3.6 1.6-6 0-2.5-1.5-4.5-4-4.5-1.7 0-2.6 1-4.5 1s-2.8-1-4.5-1Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.6 8.5 8.8 16M14.4 8.5l.8 7.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-crown" viewBox="0 0 24 24"><path d="M4.5 17 3.5 8l5 3.8L12 5.5l3.5 6.3 5-3.8-1 9Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M5 20.5h14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-layers" viewBox="0 0 24 24"><path d="M12 4 3.5 8.5 12 13l8.5-4.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m3.5 12.5 8.5 4.5 8.5-4.5M3.5 16.5 12 21l8.5-4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>' +
    '<symbol id="i-drop" viewBox="0 0 24 24"><path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.5 14.5a2.6 2.6 0 0 0 2.5 2.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></symbol>' +
    '<symbol id="i-aligner" viewBox="0 0 24 24"><path d="M4.5 7c0 7.5 3.4 12 7.5 12s7.5-4.5 7.5-12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M8.5 7c0 5 1.6 8 3.5 8s3.5-3 3.5-8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M4.5 7h4M15.5 7h4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>' +
    "</svg>";

  function icon(id, cls) { return '<svg class="' + (cls || "") + '" aria-hidden="true" focusable="false"><use href="#' + id + '"/></svg>'; }
  window.HeraIcon = icon;

  /* ---------------- Header & footer ---------------- */
  var page = document.body.getAttribute("data-page") || "home";
  var NAV = [
    { href: "index.html#rreth-nesh", key: "about", label: t("Rreth nesh", "About Us") },
    { href: "index.html#ekipi", key: "team", label: t("Ekipi ynë", "Our Team") },
    { key: "services", label: t("Shërbimet", "Services"), children: [
      { href: "ultrasound.html", key: "ultrasound", label: t("Ultrazë", "Ultrasound") },
      { href: "dentistry.html", key: "dentistry", label: t("Stomatologji", "Dentistry") },
      { href: "aesthetics.html", key: "aesthetics", label: t("Estetikë", "Aesthetics") }
    ] },
    { href: "index.html#turizem-dentar", key: "tourism", label: t("Turizmi Dentar", "Dental Tourism") },
    { href: "press.html", key: "press", label: t("Media", "Press") },
    { href: "index.html#kontakti", key: "contact", label: t("Kontakti", "Contact") }
  ];

  function cur(key) { return key === page ? ' aria-current="page"' : ""; }
  function navItems() {
    return NAV.map(function (n) {
      if (n.children) {
        var active = n.children.some(function (c) { return c.key === page; });
        return '<li class="has-sub"><button type="button" class="sub-toggle' + (active ? " is-active" : "") + '" aria-expanded="false" aria-controls="sub-' + n.key + '">' +
          n.label + '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>' +
          '<ul class="subnav" id="sub-' + n.key + '">' +
          n.children.map(function (c) { return '<li><a href="' + c.href + '"' + cur(c.key) + ">" + c.label + "</a></li>"; }).join("") + "</ul></li>";
      }
      return '<li><a href="' + n.href + '"' + cur(n.key) + ">" + n.label + "</a></li>";
    }).join("");
  }
  function mobileItems() {
    return NAV.map(function (n) {
      if (n.children) {
        return '<li class="m-group"><span class="m-group-label">' + n.label + "</span><ul>" +
          n.children.map(function (c) { return '<li><a href="' + c.href + '">' + c.label + icon("i-arrow") + "</a></li>"; }).join("") + "</ul></li>";
      }
      return '<li><a href="' + n.href + '">' + n.label + icon("i-arrow") + "</a></li>";
    }).join("");
  }
  function langSwitch(id) {
    return '<div class="lang-switch" role="group" aria-label="Gjuha / Language" id="' + id + '">' +
      '<button type="button" data-set-lang="sq" lang="sq" aria-label="Shqip">SQ</button>' +
      '<button type="button" data-set-lang="en" lang="en" aria-label="English">EN</button>' +
      '<button type="button" data-set-lang="de" lang="de" aria-label="Deutsch">DE</button></div>';
  }

  var header =
    '<a class="skip-link" href="#main">' + t("Kalo te përmbajtja", "Skip to content") + "</a>" +
    '<header class="site-header" id="top"><div class="wrap header-inner">' +
    '<a class="brand" href="index.html" aria-label="Hera Medical Center — ' + 'Ballina / Home"><img src="assets/img/logo-plum.png" alt="Hera Medical Center" width="573" height="241"></a>' +
    '<nav class="main-nav" aria-label="Kryesore / Main"><ul>' + navItems() + "</ul></nav>" +
    '<div class="header-actions">' + langSwitch("lang-desktop") +
    '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-panel">' +
    '<span class="sr-label" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">' + t("Hap menynë", "Open menu") + "</span>" + icon("i-menu") + "</button>" +
    "</div></div></header>" +
    '<div class="mobile-panel" id="mobile-panel" hidden><nav aria-label="Mobile"><ul>' +
    mobileItems() +
    "</ul></nav>" +
    '<div class="lang-row"><span>' + t("Gjuha", "Language") + "</span>" + langSwitch("lang-mobile") + "</div>" +
    "</div>";

  function phoneLink(p) { return '<a href="tel:' + p.replace(/\s/g, "") + '">' + p + "</a>"; }
  function phonesHTML(sep) {
    return CLINIC.phones && CLINIC.phones.length ? CLINIC.phones.map(phoneLink).join(sep) : ph("[Numri i telefonit]", "[Phone number]");
  }
  // Three-language text from data (German supplied explicitly, so deify leaves it alone).
  function t3(o) { return t(o.sq, o.en) + '<span class="de" lang="de">' + (o.de || o.en) + "</span>"; }
  var CLOSED = { sq: "mbyllur", en: "closed", de: "geschlossen" };
  var CLOSED_CAP = { sq: "Mbyllur", en: "Closed", de: "Geschlossen" };
  function addressHTML() { return CLINIC.address && CLINIC.address.sq ? t3(CLINIC.address) : ph("[Adresa e klinikës]", "[Clinic address]"); }
  function hoursHTML() {
    if (!CLINIC.hours || !CLINIC.hours.length) return ph("[Orari i punës]", "[Opening hours]");
    return CLINIC.hours.map(function (h) { return t3(h) + ": " + (h.closed ? t3(CLOSED) : h.time); }).join("<br>");
  }
  function hoursTableHTML() {
    return CLINIC.hours.map(function (h) {
      return '<tr><th scope="row">' + t3(h) + "</th><td>" + (h.closed ? t3(CLOSED_CAP) : h.time) + "</td></tr>";
    }).join("");
  }
  function footItem(iconId, html) { return '<span class="fc-item">' + icon(iconId) + "<span>" + html + "</span></span>"; }

  var footer =
    '<footer class="site-footer"><div class="wrap">' +
    '<div class="footer-top">' +
    '<div class="footer-brand"><img src="assets/img/logo-white.png" alt="Hera Medical Center" width="573" height="241" loading="lazy">' +
    '<div class="socials">' +
    '<a href="' + (CLINIC.instagram || "#") + '" aria-label="Instagram' + (CLINIC.instagram ? "" : " (link për t’u shtuar / link to be added)") + '">' + icon("i-ig") + "</a>" +
    '<a href="' + (CLINIC.facebook || "#") + '" aria-label="Facebook' + (CLINIC.facebook ? "" : " (link për t’u shtuar / link to be added)") + '">' + icon("i-fb") + "</a>" +
    (CLINIC.youtube ? '<a href="' + CLINIC.youtube + '" target="_blank" rel="noopener" aria-label="YouTube — Dr. Visar Disha">' + icon("i-yt") + "</a>" : "") +
    (CLINIC.tiktok ? '<a href="' + CLINIC.tiktok + '" target="_blank" rel="noopener" aria-label="TikTok — Dr. Visar Disha">' + icon("i-tt") + "</a>" : "") +
    (CLINIC.whatsapp ? '<a href="https://wa.me/' + CLINIC.whatsapp + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + icon("i-wa") + "</a>" : "") +
    "</div></div>" +
    "<div><h2>" + t("Shërbimet", "Services") + "</h2><ul>" +
    '<li><a href="dentistry.html">' + t("Stomatologji", "Dentistry") + "</a></li>" +
    '<li><a href="ultrasound.html">' + t("Ultrazë", "Ultrasound") + "</a></li>" +
    '<li><a href="aesthetics.html">' + t("Estetikë", "Aesthetics") + "</a></li>" +
    '<li><a href="index.html#turizem-dentar">' + t("Turizmi Dentar", "Dental Tourism") + "</a></li>" +
    "</ul></div>" +
    "<div><h2>" + t("Klinika", "Clinic") + "</h2><ul>" +
    '<li><a href="index.html#ekipi">' + t("Ekipi ynë", "Our team") + "</a></li>" +
    '<li><a href="index.html#rreth-nesh">' + t("Rreth nesh", "About us") + "</a></li>" +
    '<li><a href="index.html#galeria">' + t("Galeria", "Gallery") + "</a></li>" +
    '<li><a href="press.html">' + t("Media", "Press") + "</a></li>" +
    '<li><a href="privacy.html">' + t("Privatësia", "Privacy") + "</a></li></ul></div>" +
    '<div class="footer-contact"><h2>' + t("Kontakti", "Contact") + "</h2><ul>" +
    "<li>" + footItem("i-pin", addressHTML()) + "</li>" +
    "<li>" + footItem("i-phone", phonesHTML("<br>")) + "</li>" +
    (CLINIC.email ? "<li>" + footItem("i-mail", '<a href="mailto:' + CLINIC.email + '">' + CLINIC.email + "</a>") + "</li>" : "") +
    "<li>" + footItem("i-clock", hoursHTML()) + "</li></ul></div>" +
    "</div>" +
    '<div class="footer-bottom"><span>© <span data-year></span> Hera Medical Center. ' + t("Të gjitha të drejtat e rezervuara.", "All rights reserved.") + "</span>" +
    '<span><a href="privacy.html">' + t("Politika e privatësisë", "Privacy policy") + "</a> · " +
    t("Informacioni në këtë faqe nuk zëvendëson konsultën mjekësore.", "Information on this site does not replace a medical consultation.") + "</span></div>" +
    "</div></footer>";

  document.body.insertAdjacentHTML("afterbegin", SPRITE + header);
  document.body.insertAdjacentHTML("beforeend", footer);
  Array.prototype.forEach.call(document.querySelectorAll("[data-year]"), function (el) { el.textContent = new Date().getFullYear(); });

  // Fill clinic contact slots if real values are configured.
  Array.prototype.forEach.call(document.querySelectorAll("[data-clinic]"), function (el) {
    var k = el.getAttribute("data-clinic");
    if (k === "phone") { if (CLINIC.phones && CLINIC.phones.length) el.innerHTML = phonesHTML(el.hasAttribute("data-inline") ? " · " : "<br>"); return; }
    if (k === "address") { if (CLINIC.address && CLINIC.address.sq) el.innerHTML = addressHTML(); return; }
    if (k === "hours-table") { if (CLINIC.hours && CLINIC.hours.length) el.innerHTML = hoursTableHTML(); return; }
    var v = CLINIC[k];
    if (!v) return;
    if (k === "whatsapp") el.innerHTML = '<a href="https://wa.me/' + v + '">+' + v + "</a>";
    else if (k === "email") el.innerHTML = '<a href="mailto:' + v + '">' + v + "</a>";
    else el.textContent = v;
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-wa-link]"), function (a) {
    if (CLINIC.whatsapp) { a.href = "https://wa.me/" + CLINIC.whatsapp; a.target = "_blank"; a.rel = "noopener"; }
    else {
      a.href = "#kontakti";
      a.setAttribute("title", "Numri i WhatsApp do të shtohet / WhatsApp number to be added");
    }
  });

  /* ---------------- Language ---------------- */
  var LANGS = ["sq", "en", "de"];
  var DE = window.HERA_DE || {};
  function de(en) { var k = String(en).replace(/\s+/g, " ").trim(); return Object.prototype.hasOwnProperty.call(DE, k) ? DE[k] : en; }

  // German is generated from the English text: every .en element gets a .de sibling,
  // and data-en-* attributes get data-de-* twins. Missing keys fall back to English.
  function deify(root) {
    root = root || document;
    Array.prototype.forEach.call(root.querySelectorAll(".en"), function (el) {
      var next = el.nextElementSibling;
      if (next && next.classList.contains("de")) return;
      var d = document.createElement(el.tagName);
      d.className = el.className.replace(/\ben\b/, "de");
      d.setAttribute("lang", "de");
      d.innerHTML = de(el.innerHTML);
      el.insertAdjacentElement("afterend", d);
    });
    ["placeholder", "aria-label", "alt", "title", "label"].forEach(function (a) {
      Array.prototype.forEach.call(root.querySelectorAll("[data-en-" + a + "]"), function (el) {
        el.setAttribute("data-de-" + a, de(el.getAttribute("data-en-" + a)));
      });
    });
    Array.prototype.forEach.call(root.querySelectorAll("option[data-en]"), function (o) { o.setAttribute("data-de", de(o.getAttribute("data-en"))); });
    Array.prototype.forEach.call(root.querySelectorAll("[data-label-en]"), function (el) { el.setAttribute("data-label-de", de(el.getAttribute("data-label-en"))); });
  }
  (function () {
    var html = document.documentElement, meta = document.querySelector('meta[name="description"]');
    if (html.getAttribute("data-title-en")) html.setAttribute("data-title-de", de(html.getAttribute("data-title-en")));
    if (meta && meta.getAttribute("data-en")) meta.setAttribute("data-de", de(meta.getAttribute("data-en")));
    deify(document);
  })();

  function getInitialLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(q) > -1) return q;
    var s = store.get(LANG_KEY);
    if (LANGS.indexOf(s) > -1) return s;
    // First visit from a German-language browser (DACH): start in German.
    var nav = (navigator.language || "").toLowerCase();
    return nav.indexOf("de") === 0 ? "de" : "sq";
  }
  function setLang(lang) {
    var html = document.documentElement;
    html.setAttribute("lang", lang);
    var title = html.getAttribute("data-title-" + lang);
    if (title) document.title = title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc && desc.getAttribute("data-" + lang)) desc.setAttribute("content", desc.getAttribute("data-" + lang));
    Array.prototype.forEach.call(document.querySelectorAll("[data-set-lang]"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === lang));
    });
    // Attribute translations: data-sq-placeholder / data-en-placeholder, etc.
    ["placeholder", "aria-label", "alt", "title"].forEach(function (attr) {
      Array.prototype.forEach.call(document.querySelectorAll("[data-" + lang + "-" + attr + "]"), function (el) {
        el.setAttribute(attr, el.getAttribute("data-" + lang + "-" + attr));
      });
    });
    // <option> text cannot hold spans.
    Array.prototype.forEach.call(document.querySelectorAll("option[data-en]"), function (o) {
      if (!o.hasAttribute("data-sq")) o.setAttribute("data-sq", o.textContent);
      o.textContent = o.getAttribute("data-" + lang);
    });
    store.set(LANG_KEY, lang);
    document.dispatchEvent(new CustomEvent("hera:lang", { detail: lang }));
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-set-lang]");
    if (b) setLang(b.getAttribute("data-set-lang"));
  });
  setLang(getInitialLang());
  window.HeraLang = function () { return document.documentElement.getAttribute("lang"); };

  /* ---------------- Header scroll state ---------------- */
  var hdr = document.querySelector(".site-header");
  function onScroll() { hdr.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- Mobile menu ---------------- */
  var toggle = document.querySelector(".menu-toggle");
  var panel = document.getElementById("mobile-panel");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
    var sr = toggle.querySelector(".sr-label");
    sr.innerHTML = open ? t("Mbyll menynë", "Close menu") : t("Hap menynë", "Open menu");
    deify(sr);
    document.body.classList.toggle("menu-open", open);
    if (open) {
      panel.hidden = false;
      // Focus stays on the toggle; the panel follows it in tab order.
      void panel.offsetHeight; // flush styles so the open transition runs
      panel.classList.add("is-open");
    } else {
      panel.classList.remove("is-open");
      setTimeout(function () { if (!panel.classList.contains("is-open")) panel.hidden = true; }, 260);
    }
  }
  toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
  panel.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setMenu(false); toggle.focus(); }
  });
  window.addEventListener("resize", function () { if (window.innerWidth > 1080 && toggle.getAttribute("aria-expanded") === "true") setMenu(false); });

  /* ---------------- Services dropdown (desktop) ---------------- */
  Array.prototype.forEach.call(document.querySelectorAll(".main-nav .has-sub"), function (li) {
    var btn = li.querySelector(".sub-toggle");
    function set(open) { li.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", String(open)); }
    btn.addEventListener("click", function () { set(btn.getAttribute("aria-expanded") !== "true"); });
    li.addEventListener("mouseenter", function () { btn.setAttribute("aria-expanded", "true"); });
    li.addEventListener("mouseleave", function () { if (!li.classList.contains("is-open")) btn.setAttribute("aria-expanded", "false"); });
    li.addEventListener("focusout", function (e) { if (!li.contains(e.relatedTarget)) set(false); });
    li.addEventListener("keydown", function (e) { if (e.key === "Escape") { set(false); btn.focus(); } });
    document.addEventListener("click", function (e) { if (!li.contains(e.target)) set(false); });
  });

  /* ---------------- Clinic video: plays with sound only when the visitor asks ---------------- */
  // Browsers only allow autoplay when muted, so the video starts silently once it is in view
  // and a "Play with sound" button restarts it with sound. Skipped for reduced motion and data saver.
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  var editingPage = !!document.querySelector('meta[name="hera-edit-version"]');
  Array.prototype.forEach.call(document.querySelectorAll(".video-frame"), function (frame) {
    var vid = frame.querySelector("video"), playBtn = frame.querySelector(".video-play");
    if (!vid || !playBtn) return;
    var withSound = false;
    if (!reduceMotion && !saveData && !editingPage && "IntersectionObserver" in window) {
      vid.muted = true; vid.loop = true; vid.preload = "auto";
      frame.classList.add("is-autoplay");
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (withSound) return;
          if (en.isIntersecting) {
            var p = vid.play();
            if (p && p.catch) p.catch(function () { frame.classList.remove("is-autoplay"); });
          } else { vid.pause(); }
        });
      }, { threshold: 0.35 }).observe(frame);
    }
    // Only one video plays with sound at a time.
    document.addEventListener("hera:video-sound", function (e) {
      if (e.detail !== vid && withSound && !vid.paused) vid.pause();
    });
    vid.addEventListener("play", function () {
      if (withSound) document.dispatchEvent(new CustomEvent("hera:video-sound", { detail: vid }));
    });
    playBtn.addEventListener("click", function () {
      withSound = true;
      document.dispatchEvent(new CustomEvent("hera:video-sound", { detail: vid }));
      vid.loop = false; vid.muted = false; vid.controls = true;
      if (frame.classList.contains("is-autoplay")) vid.currentTime = 0;
      frame.classList.remove("is-autoplay");
      frame.classList.add("is-playing");
      var p = vid.play(); if (p && p.catch) p.catch(function () { /* user can press play in the controls */ });
      vid.focus();
    });
  });

  /* ---------------- Press centre: author filter + "show more" ---------------- */
  var pg = document.getElementById("press-grid"), pMore = document.getElementById("press-more");
  if (pg && pMore) {
    var pLimit = parseInt(pg.getAttribute("data-show"), 10) || 12, pFilter = "all", pOpen = false;
    var pCards = Array.prototype.slice.call(pg.querySelectorAll(".press-card"));
    function pRender() {
      var match = pCards.filter(function (c) { return pFilter === "all" || c.getAttribute("data-person") === pFilter; });
      pCards.forEach(function (c) { c.classList.add("is-hidden"); c.classList.remove("is-extra"); });
      match.forEach(function (c, i) { if (pOpen || i < pLimit) c.classList.remove("is-hidden"); });
      var rest = match.length - pLimit;
      pMore.hidden = pOpen || rest <= 0;
      pMore.querySelector(".press-more-count").textContent = rest > 0 ? "(" + rest + ")" : "";
    }
    Array.prototype.forEach.call(document.querySelectorAll(".press-filter"), function (b) {
      b.addEventListener("click", function () {
        pFilter = b.getAttribute("data-filter"); pOpen = false;
        Array.prototype.forEach.call(document.querySelectorAll(".press-filter"), function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        pRender();
      });
    });
    pMore.addEventListener("click", function () { pOpen = true; pRender(); });
    pRender();
  }

  /* ---------------- "Show more" for the moments gallery ---------------- */
  var mg = document.getElementById("moments-gallery"), moreBtn = document.getElementById("moments-more");
  if (mg && moreBtn) {
    var limit = parseInt(mg.getAttribute("data-show"), 10) || 9;
    var items = mg.querySelectorAll(".g-item");
    if (items.length > limit) {
      Array.prototype.forEach.call(items, function (it, i) { if (i >= limit) it.classList.add("is-extra"); });
      mg.classList.add("is-collapsed");
      moreBtn.hidden = false;
      moreBtn.querySelector(".more-label").insertAdjacentHTML("beforeend", " (" + (items.length - limit) + ")");
      moreBtn.addEventListener("click", function () {
        var open = mg.classList.toggle("is-collapsed") === false;
        moreBtn.setAttribute("aria-expanded", String(open));
        if (open) { var first = items[limit]; if (first) first.focus({ preventScroll: true }); }
        else { mg.scrollIntoView({ behavior: "smooth", block: "start" }); }
      });
    }
  }

  /* ---------------- Reveal on scroll ---------------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    Array.prototype.forEach.call(reveals, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add("is-in"); });
  }

  /* ---------------- Gallery lightbox ---------------- */
  var lb = document.querySelector(".lightbox");
  if (lb && typeof lb.showModal === "function") {
    var lbImg = lb.querySelector("img");
    document.addEventListener("click", function (e) {
      var item = e.target.closest(".g-item[data-full]");
      if (!item) return;
      lbImg.src = item.getAttribute("data-full");
      lbImg.alt = item.querySelector("img").alt;
      lb.showModal();
    });
    lb.querySelector(".lb-close").addEventListener("click", function () { lb.close(); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
  }

  /* ---------------- Forms (demo — no backend connected) ---------------- */
  var MSG = {
    required: ["Kjo fushë është e detyrueshme.", "This field is required."],
    name: ["Ju lutemi shkruani emrin dhe mbiemrin.", "Please enter your full name."],
    phone: ["Shkruani një numër telefoni të vlefshëm, p.sh. +383 44 123 456.", "Enter a valid phone number, e.g. +383 44 123 456."],
    email: ["Shkruani një adresë email-i të vlefshme.", "Enter a valid email address."],
    contact: ["Shkruani një email ose numër WhatsApp të vlefshëm.", "Enter a valid email or WhatsApp number."],
    select: ["Ju lutemi zgjidhni një opsion.", "Please choose an option."],
    datePast: ["Zgjidhni një datë sot ose më vonë.", "Choose today or a later date."],
    dateOrder: ["Data e kthimit duhet të jetë pas datës së mbërritjes.", "The departure date must be after the arrival date."],
    consent: ["Ju lutemi konfirmoni pëlqimin për të vazhduar.", "Please confirm your consent to continue."]
  };
  function msg(key) { var m = MSG[key], l = HeraLang(); return l === "en" ? m[1] : l === "de" ? de(m[1]) : m[0]; }
  var reEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var rePhone = /^\+?[\d\s().-]{7,20}$/;
  function todayISO() {
    var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 10);
  }

  function validateField(el, form) {
    var v = (el.type === "checkbox") ? el.checked : el.value.trim();
    var rule = el.getAttribute("data-rule");
    var err = null;
    if (el.required && (v === "" || v === false)) err = el.type === "checkbox" ? "consent" : (el.tagName === "SELECT" ? "select" : "required");
    else if (v !== "" && v !== false) {
      if (rule === "name" && v.length < 3) err = "name";
      if (rule === "phone" && (!rePhone.test(v) || v.replace(/\D/g, "").length < 7)) err = "phone";
      if (rule === "email" && !reEmail.test(v)) err = "email";
      if (rule === "contact" && !reEmail.test(v) && !(rePhone.test(v) && v.replace(/\D/g, "").length >= 7)) err = "contact";
      if (el.type === "date" && v < todayISO()) err = "datePast";
      if (rule === "after") {
        var other = form.querySelector("#" + el.getAttribute("data-after"));
        if (other && other.value && v < other.value) err = "dateOrder";
      }
    }
    var box = document.getElementById(el.id + "-err");
    el.setAttribute("aria-invalid", err ? "true" : "false");
    if (box) {
      box.setAttribute("data-err", err || "");
      box.innerHTML = err ? icon("i-alert") + "<span>" + msg(err) + "</span>" : "";
      box.classList.toggle("is-visible", !!err);
    }
    return err;
  }

  function fieldLabel(el) {
    var short = el.getAttribute("data-label-" + HeraLang());
    if (short) return short;
    var l = document.querySelector('label[for="' + el.id + '"]');
    if (!l) return el.name;
    var part = l.querySelector("." + HeraLang());
    return (part || l).textContent.replace(/\s*\(.*\)\s*$/, "").trim();
  }

  Array.prototype.forEach.call(document.querySelectorAll("form[data-demo-form]"), function (form) {
    var fields = form.querySelectorAll("input, select, textarea");
    var summary = form.querySelector(".form-summary");
    var result = document.getElementById(form.getAttribute("data-result"));
    Array.prototype.forEach.call(form.querySelectorAll('input[type="date"]'), function (d) { d.min = todayISO(); });

    Array.prototype.forEach.call(fields, function (el) {
      el.addEventListener("blur", function () { if (el.getAttribute("aria-invalid") === "true" || el.value) validateField(el, form); });
      el.addEventListener("input", function () { if (el.getAttribute("aria-invalid") === "true") validateField(el, form); });
      el.addEventListener("change", function () { if (el.getAttribute("aria-invalid") === "true") validateField(el, form); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = [];
      Array.prototype.forEach.call(fields, function (el) { if (el.id && validateField(el, form)) bad.push(el); });
      if (bad.length) {
        summary.innerHTML = "<strong>" + ({ en: "Please check the highlighted fields:", de: de("Please check the highlighted fields:") }[HeraLang()] || "Ju lutemi kontrolloni fushat e shënuara:") + "</strong><ul>" +
          bad.map(function (el) { return '<li><a href="#' + el.id + '">' + fieldLabel(el) + "</a></li>"; }).join("") + "</ul>";
        summary.classList.add("is-visible");
        summary.focus();
        return;
      }
      summary.classList.remove("is-visible");
      form.hidden = true;
      result.classList.add("is-visible");
      result.setAttribute("tabindex", "-1");
      result.focus();
    });

    summary.addEventListener("click", function (e) {
      var a = e.target.closest("a"); if (!a) return;
      e.preventDefault();
      var el = document.querySelector(a.getAttribute("href")); if (el) el.focus();
    });

    if (result) {
      var again = result.querySelector("[data-reset]");
      if (again) again.addEventListener("click", function () {
        form.reset(); form.hidden = false; result.classList.remove("is-visible");
        Array.prototype.forEach.call(fields, function (el) { el.removeAttribute("aria-invalid"); var b = document.getElementById(el.id + "-err"); if (b) b.classList.remove("is-visible"); });
        var first = form.querySelector("input, select, textarea"); if (first) first.focus();
      });
    }
  });

  // Re-render visible error messages when the language changes.
  document.addEventListener("hera:lang", function () {
    Array.prototype.forEach.call(document.querySelectorAll(".error.is-visible[data-err]"), function (box) {
      var k = box.getAttribute("data-err"); if (k) box.innerHTML = icon("i-alert") + "<span>" + msg(k) + "</span>";
    });
  });

  // Pre-select a service when arriving from a service page (?service=dentistry#kontakti).
  var svc = new URLSearchParams(location.search).get("service");
  var svcSel = document.getElementById("b-service");
  if (svc && svcSel) {
    Array.prototype.forEach.call(svcSel.options, function (o) { if (o.value === svc) svcSel.value = svc; });
  }
})();
