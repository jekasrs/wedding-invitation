/* ==========================================================================
   APP — рендеринг секций и интерактив
   Контент берётся из config.js, здесь только разметка и поведение.
   ========================================================================== */

(function () {
  "use strict";

  var S = window.WEDDING;
  if (!S) return;

  /* --- Утилиты ------------------------------------------------------------ */
  var ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return ESC_MAP[ch];
    });
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  var ARROW_UP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
  var ARROW_DOWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 5v14M6 13l6 6 6-6"/></svg>';
  var COPY_ICON = '<svg class="palette__copy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="8.5" y="8.5" width="11" height="11" rx="1.4"/><path d="M15.5 8.5v-3A1.5 1.5 0 0 0 14 4H5.5A1.5 1.5 0 0 0 4 5.5V14a1.5 1.5 0 0 0 1.5 1.5h3"/></svg>';

  var ICONS = {
    rings:
      '<circle cx="9.4" cy="12" r="5.1"/><circle cx="14.6" cy="12" r="5.1"/>',
    dinner:
      '<path d="M8 3.5h8l-.8 6.2a3.2 3.2 0 0 1-6.4 0L8 3.5Z"/><path d="M12 13.2V20"/><path d="M9 20h6"/>',
    transfer:
      '<path d="M6 16.5v-2.8l1.6-3.8a2 2 0 0 1 1.8-1.3h5.2a2 2 0 0 1 1.8 1.3l1.6 3.8v2.8"/><path d="M6 13.7h12"/><circle cx="8.6" cy="17.2" r="1.2"/><circle cx="15.4" cy="17.2" r="1.2"/>',
    cake:
      '<path d="M5.5 20.5h13"/><path d="M6.8 20.5v-6.2c0-1 .8-1.8 1.8-1.8h6.8c1 0 1.8.8 1.8 1.8v6.2"/><path d="M6 15.8c1.4 1.2 2.7 1.2 4.1 0 1.3 1.2 2.6 1.2 3.9 0 1.3 1.2 2.6 1.2 4 0"/><path d="M12 12.5V9.4"/><path d="M12 6.6c.9-.7.9-1.7 0-2.3-.9.6-.9 1.6 0 2.3Z"/>',
    sparkles:
      '<path d="M12 3.2c.6 3.7 2 5.1 5.7 5.7-3.7.6-5.1 2-5.7 5.7-.6-3.7-2-5.1-5.7-5.7 3.7-.6 5.1-2 5.7-5.7Z"/><path d="M18.4 15.5c.3 1.8 1 2.5 2.8 2.8-1.8.3-2.5 1-2.8 2.8-.3-1.8-1-2.5-2.8-2.8 1.8-.3 2.5-1 2.8-2.8Z"/><path d="M5.6 15.2c.2 1.2.7 1.7 1.9 1.9-1.2.2-1.7.7-1.9 1.9-.2-1.2-.7-1.7-1.9-1.9 1.2-.2 1.7-.7 1.9-1.9Z"/>',
    moon:
      '<path d="M15.4 3.8a8.4 8.4 0 1 0 4.8 13.2 8.6 8.6 0 0 1-4.8-13.2Z"/>',
  };

  function icon(name) {
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      (ICONS[name] || "") +
      "</svg>"
    );
  }

  function eyebrow(data, options) {
    var opts = options || {};
    var classes = "eyebrow";
    if (opts.center) classes += " eyebrow--center";
    if (opts.light) classes += " eyebrow--light";
    return (
      '<p class="' + classes + '">' +
      '<span class="eyebrow__text">' + esc(data.eyebrow) + "</span>" +
      "</p>"
    );
  }

  function textHtml(value) {
    return esc(value).replace(/Санкт-Петербург/g, '<span class="nowrap">Санкт-Петербург</span>');
  }

  function ornament(light) {
    return (
      '<span class="ornament' + (light ? " ornament--light" : "") + '" aria-hidden="true">' +
      '<span class="ornament__line"></span>' +
      '<span class="ornament__diamond"></span>' +
      '<span class="ornament__line"></span>' +
      "</span>"
    );
  }

  function picture(photo, options) {
    var opts = options || {};
    var sizes = opts.sizes || "100vw";
    var loading = opts.eager ? "eager" : "lazy";
    var priority = opts.eager ? ' fetchpriority="high"' : "";
    var webpSet = photo.webpSrcset || photo.webp || "";
    var jpgSet = photo.srcset || "";
    var dimensions = "";
    if (opts.width && opts.height) {
      dimensions = ' width="' + opts.width + '" height="' + opts.height + '"';
    }
    return (
      "<picture>" +
      (webpSet
        ? '<source type="image/webp" srcset="' + esc(webpSet) + '" sizes="' + esc(sizes) + '">'
        : "") +
      '<img src="' + esc(photo.src) + '"' +
      (jpgSet ? ' srcset="' + esc(jpgSet) + '" sizes="' + esc(sizes) + '"' : "") +
      ' alt="' + esc(opts.alt || photo.alt || "") + '"' +
      ' loading="' + loading + '"' + priority +
      ' decoding="async"' + dimensions + ">" +
      "</picture>"
    );
  }

  function sprig() {
    return (
      '<svg class="sprig invitation__sprig" viewBox="0 0 160 260" fill="none" ' +
      'stroke="currentColor" stroke-width="1" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      '<path d="M84 254c-6-42-2-84-6-124-4-36 2-76 14-112"/>' +
      '<path d="M79 207c-18-3-31-15-34-33 17 2 30 14 34 33Z"/>' +
      '<path d="M80 178c17-2 29-13 32-30-16 2-28 13-32 30Z"/>' +
      '<path d="M77 150c-17-3-29-15-32-32 16 2 28 14 32 32Z"/>' +
      '<path d="M79 122c16-2 28-13 31-29-16 2-27 13-31 29Z"/>' +
      '<path d="M76 96c-15-3-26-13-29-28 15 2 25 12 29 28Z"/>' +
      '<path d="M82 70c14-2 24-11 27-25-14 2-23 11-27 25Z"/>' +
      '<path d="M92 18c-3-8 0-14 6-16 1 7-1 13-6 16Z"/>' +
      '<path d="M82 96c2-7 5-12 10-16"/><path d="M78 150c-2-7-5-12-10-16"/>' +
      "</svg>"
    );
  }

  /* --- Панель навигации --------------------------------------------------- */
  function topbar() {
    return (
      '<header class="topbar" data-topbar>' +
      '<a class="topbar__monogram" href="#hero" aria-label="Вернуться наверх">' +
      esc(S.couple.monogram) +
      "</a>" +
      '<div class="topbar__right">' +
      '<span class="topbar__date">' + esc(S.event.dateShort) + "</span>" +
      '<a class="topbar__link" href="#rsvp">' + esc(S.rsvp.navLabel) + " " + ARROW_DOWN + "</a>" +
      "</div>" +
      '<span class="topbar__progress" aria-hidden="true"></span>' +
      "</header>"
    );
  }

  /* --- Hero --------------------------------------------------------------- */
  function hero() {
    var names = S.couple.groom + " и " + S.couple.bride;
    return (
      '<section class="hero" id="hero" aria-label="' + esc(names) + ' — приглашение">' +
      '<div class="hero__media" aria-hidden="true">' +
      picture(S.event.heroPhoto, {
        alt: S.event.heroPhoto.alt,
        sizes: "100vw",
        eager: true,
        width: 1500,
        height: 2250,
      }) +
      "</div>" +
      '<div class="hero__veil" aria-hidden="true"></div>' +
      '<div class="hero__inner">' +
      '<div class="hero__top" data-hero style="--hero-delay:80ms">' +
      '<p class="hero__label">' + esc(S.event.label) + "</p>" +
      "</div>" +
      '<div class="hero__main">' +
      '<h1 class="hero__names" aria-label="' + esc(names) + '">' +
      '<span class="hero__name" data-hero style="--hero-delay:200ms">' + esc(S.couple.groom) + "</span>" +
      '<span class="hero__amp" aria-hidden="true" data-hero style="--hero-delay:560ms">' + esc(S.couple.heroAmpersand) + "</span>" +
      '<span class="hero__name hero__name--last" data-hero style="--hero-delay:380ms">' + esc(S.couple.bride) + "</span>" +
      "</h1>" +
      '<p class="hero__date" data-hero style="--hero-delay:720ms">' + esc(S.event.dateDisplay) + "</p>" +
      '<p class="hero__invite" data-hero style="--hero-delay:860ms">' + esc(S.event.invitationLine) + "</p>" +
      "</div>" +
      '<div class="hero__bottom" data-hero style="--hero-delay:1020ms">' +
      '<a class="hero__scroll" href="#invitation">' +
      "<span>" + esc(S.event.scrollHint) + "</span>" +
      "</a>" +
      "</div>" +
      "</div>" +
      '<p class="hero__caption" aria-hidden="true">' + esc(S.event.photoCaption) + "</p>" +
      "</section>"
    );
  }

  /* --- Приглашение ----------------------------------------------------- */
  function invitation() {
    var data = S.invitation;
    return (
      '<section class="section invitation" id="invitation" aria-labelledby="invitation-title">' +
      sprig() +
      '<div class="wrap invitation__inner">' +
      eyebrow(data, { center: true }) +
      '<h2 class="display invitation__title" id="invitation-title" data-reveal>' + esc(data.title) + "</h2>" +
      '<div class="invitation__body">' +
      data.paragraphs
        .map(function (text, index) {
          var isVerse = Array.isArray(text);
          var body = isVerse
            ? text.map(function (line) {
                return '<span class="invitation__line">' + textHtml(line) + "</span>";
              }).join("")
            : textHtml(text);
          return '<p' + (isVerse ? ' class="invitation__verse"' : "") +
            ' data-reveal style="--reveal-delay:' + (80 + index * 90) + 'ms">' + body + "</p>";
        })
        .join("") +
      "</div>" +
      '<p class="script invitation__signature" data-reveal style="--reveal-delay:120ms">' +
      esc(data.signature) +
      "</p>" +
      (data.circles && data.circles.length
        ? '<ul class="invitation__circles" data-reveal style="--reveal-delay:180ms">' +
          data.circles.map(function (circle) {
            return '<li class="invitation__circle">' +
              picture(circle, { sizes: "(max-width: 900px) 140px, 184px", width: 400, height: 400 }) +
              "</li>";
          }).join("") +
          "</ul>"
        : "") +
      "</div>" +
      "</section>"
    );
  }

  /* --- Место ----------------------------------------------------------- */
  function location() {
    var data = S.venue;
    return (
      '<section class="section location" id="location" aria-labelledby="location-title">' +
      '<div class="wrap">' +
      '<div class="location__head">' +
      "<div>" +
      eyebrow(data) +
      '<h2 class="location__title" id="location-title" data-reveal>' + esc(data.name) + "</h2>" +
      '<p class="location__note" data-reveal>' + esc(data.note) + "</p>" +
      "</div>" +
      '<div class="location__aside" data-reveal="fade">' +
      '<p class="location__kicker">' + esc(data.kicker) + "</p>" +
      '<address class="location__address">' +
      (data.addressLines || [data.address]).map(function (line) {
        return "<span>" + esc(line) + "</span>";
      }).join("") +
      "</address>" +
      '<a class="btn" href="' + esc(data.mapUrl) + '" target="_blank" rel="noopener noreferrer">' +
      esc(data.mapLabel) + ARROW +
      "</a>" +
      "</div>" +
      "</div>" +
      '<figure class="location__figure" data-reveal="fade">' +
      '<div class="location__media" data-parallax="0.05">' +
      picture(data.photo, { sizes: "(min-width: 1400px) 1136px, 92vw", width: 1400, height: 920 }) +
      "</div>" +
      '<figcaption class="location__caption"><span>' + esc(data.photo.caption) +
      "</span></figcaption>" +
      "</figure>" +
      "</div>" +
      "</section>"
    );
  }

  /* --- Программа ------------------------------------------------------- */
  function program() {
    var data = S.program;
    return (
      '<section class="section program" id="program" aria-labelledby="program-title">' +
      '<div class="wrap">' +
      '<div class="section-head program__head">' +
      '<div class="section-head__main">' +
      eyebrow(data) +
      '<h2 class="display h2" id="program-title" data-reveal>' + esc(data.title) + "</h2>" +
      "</div>" +
      '<p class="section-head__aside body-sm" data-reveal>' + esc(data.subtitle) + "</p>" +
      "</div>" +
      '<ol class="timeline" data-timeline>' +
      data.items
        .map(function (item, index) {
          return (
            '<li class="timeline__item" data-reveal style="--reveal-delay:' + index * 80 + 'ms">' +
            '<p class="timeline__time"><time>' + esc(item.time) + "</time></p>" +
            '<span class="timeline__marker" aria-hidden="true">' + icon(item.icon) + "</span>" +
            '<div class="timeline__body">' +
            "<h3>" + esc(item.title) + "</h3>" +
            "<p>" + esc(item.description) + "</p>" +
            "</div>" +
            "</li>"
          );
        })
        .join("") +
      "</ol>" +
      "</div>" +
      "</section>"
    );
  }

  /* --- Dress code ------------------------------------------------------ */
  function relativeLuminance(hex) {
    var value = hex.replace("#", "");
    if (value.length === 3) {
      value = value.split("").map(function (c) { return c + c; }).join("");
    }
    var rgb = [0, 2, 4].map(function (offset) {
      var channel = parseInt(value.slice(offset, offset + 2), 16) / 255;
      return channel <= 0.03928 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  }

  function swatch(item) {
    var ink = relativeLuminance(item.hex) > 0.5 ? "#2E3042" : "#F7F1E7";
    return (
      '<li><button class="palette__item" type="button" data-copy="' + esc(item.hex) + '" ' +
      'aria-label="Скопировать HEX-код ' + esc(item.name) + ': ' + esc(item.hex) + '" ' +
      'style="--swatch:' + esc(item.hex) + ';--swatch-ink:' + ink + '">' +
      '<span class="palette__color" aria-hidden="true">' + COPY_ICON + "</span>" +
      '<span class="palette__name">' + esc(item.name) + "</span>" +
      '<span class="palette__hex">' + esc(item.hex) + "</span>" +
      "</button></li>"
    );
  }

  function dressCode() {
    var data = S.dressCode;
    return (
      '<section class="section dress" id="dress-code" aria-labelledby="dress-title">' +
      '<div class="wrap">' +
      '<header class="dress__head">' +
      eyebrow(data, { center: true }) +
      '<h2 class="dress__title" id="dress-title" data-reveal>' + esc(data.title) + "</h2>" +
      '<p class="dress__subtitle" data-reveal>' + esc(data.subtitle) + "</p>" +
      "</header>" +
      '<ul class="palette" aria-label="Палитра праздника" data-palette>' +
      data.palette.map(swatch).join("") +
      "</ul>" +
      '<p class="visually-hidden" role="status" aria-live="polite" data-palette-hint></p>' +
      (data.note
        ? '<p class="dress__note" data-reveal>' + esc(data.note) + "</p>"
        : "") +
      "</div>" +
      "</section>"
    );
  }

  /* --- Анкета ------------------------------------------------------------ */
  function rsvp() {
    var data = S.rsvp;
    var form = data.form;
    return (
      '<section class="section rsvp" id="rsvp" aria-labelledby="rsvp-title">' +
      '<div class="wrap">' +
      (data.organizer
        ? '<div class="rsvp__organizer" data-reveal>' +
          '<p class="rsvp__organizer-label">' + esc(data.organizer.label) + "</p>" +
          '<p class="rsvp__organizer-text">' + esc(data.organizer.text) + "</p>" +
          '<div class="rsvp__organizer-contact">' +
          '<p class="rsvp__organizer-name">' + esc(data.organizer.name) + "</p>" +
          '<a class="rsvp__organizer-phone" href="' + esc(data.organizer.phoneHref) + '" ' +
          'aria-label="Позвонить организатору: ' + esc(data.organizer.phoneDisplay) + '">' +
          esc(data.organizer.phoneDisplay) + "</a>" +
          "</div>" +
          "</div>"
        : "") +
      '<header class="rsvp__head">' +
      '<h2 class="rsvp__title" id="rsvp-title" data-reveal>' + esc(data.title) + "</h2>" +
      '<p class="rsvp__subtitle" data-reveal>' + esc(data.subtitle) + "</p>" +
      "</header>" +
      '<div class="rsvp__frame" data-rsvp data-reveal="fade">' +
      '<div class="rsvp__embed">' +
      '<div class="rsvp__loader" data-rsvp-loader><span>' + esc(S.couple.monogram) + "</span></div>" +
      '<iframe src="' + esc(form.src) + '" name="' + esc(form.name) + '" ' +
      'width="' + esc(form.width) + '" height="' + esc(form.height) + '" ' +
      'title="' + esc(data.formTitle) + '" loading="lazy"></iframe>' +
      "</div>" +
      '<div class="rsvp__success" data-rsvp-success hidden>' +
      '<div class="rsvp__success-inner">' +
      '<span class="rsvp__monogram" aria-hidden="true">' + esc(S.couple.monogram) + "</span>" +
      ornament() +
      '<p class="rsvp__success-title" data-rsvp-success-title tabindex="-1">' +
      esc(data.success.title) + "</p>" +
      '<p class="rsvp__success-text">' + esc(data.success.text) + "</p>" +
      '<button class="rsvp__success-edit" type="button" data-rsvp-edit>' +
      esc(data.success.editLabel) + "</button>" +
      "</div>" +
      "</div>" +
      '<div class="rsvp__notice" data-rsvp-notice role="status" hidden>' +
      '<div class="rsvp__notice-inner">' +
      '<span class="rsvp__monogram" aria-hidden="true">' + esc(S.couple.monogram) + "</span>" +
      ornament() +
      '<p class="rsvp__notice-title">' + esc(data.unavailable.title) + "</p>" +
      '<p class="rsvp__notice-text">' +
      esc(data.unavailable.text).replace(
        "ссылку",
        '<a class="rsvp__fallback-link" href="' + esc(form.publicUrl) +
        '" target="_blank" rel="noopener noreferrer">ссылку</a>'
      ) +
      "</p>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="rsvp__fallback">' +
      '<p class="rsvp__fallback-note">' +
      esc(data.fallbackNote).replace(
        "ссылку",
        '<a class="rsvp__fallback-link" href="' + esc(form.publicUrl) +
        '" target="_blank" rel="noopener noreferrer">ссылку</a>'
      ) +
      "</p>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  /* --- Финал ----------------------------------------------------------- */
  function finale() {
    var data = S.finale;
    var quoteLines = Array.isArray(data.quote) ? data.quote : [data.quote];
    return (
      '<footer class="finale" id="finale" data-theme="dark" aria-labelledby="finale-title">' +
      '<div class="finale__media" aria-hidden="true" data-parallax="0.035">' +
      picture(data.photo, { alt: data.photo.alt, sizes: "100vw", width: 2000, height: 3000 }) +
      "</div>" +
      '<div class="finale__veil" aria-hidden="true"></div>' +
      '<div class="finale__content">' +
      '<p class="finale__quote" data-reveal>' +
      quoteLines.map(function (line) {
        return '<span class="finale__quote-line">' + esc(line) + "</span>";
      }).join("") +
      "</p>" +
      '<p class="finale__names" id="finale-title" data-reveal>' +
      esc(S.couple.groom) + ' <span class="amp" aria-hidden="true">' + esc(S.couple.heroAmpersand) + "</span> " +
      esc(S.couple.bride) +
      "</p>" +
      '<p class="finale__meta" data-reveal>' + esc(data.date) + ", " + textHtml(data.city) + "</p>" +
      "</div>" +
      '<div class="finale__footer">' +
      "<span>" + esc(S.couple.monogram) + "</span>" +
      '<a class="finale__top" href="#hero">' + esc(data.backToTop) + " " + ARROW_UP + "</a>" +
      "</div>" +
      "</footer>"
    );
  }

  /* --- Сборка страницы ------------------------------------------------------ */
  function renderApp() {
    return (
      topbar() +
      '<main id="main">' +
      hero() + invitation() + program() + location() +
      dressCode() + rsvp() +
      "</main>" +
      finale()
    );
  }

  /* --- Запуск и общие эффекты ---------------------------------------------- */
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function applyPalette() {
    S.dressCode.palette.forEach(function (item) {
      document.documentElement.style.setProperty("--c-" + item.key, item.hex);
    });
    if (S.theme && S.theme.paper) {
      document.documentElement.style.setProperty("--c-antique", S.theme.paper);
    }
  }

  function setMeta(attribute, name, value) {
    var selector = "meta[" + attribute + '="' + name + '"]';
    var element = document.head.querySelector(selector);
    if (!element) {
      element = document.createElement("meta");
      element.setAttribute(attribute, name);
      document.head.appendChild(element);
    }
    element.setAttribute("content", value);
  }

  function applyMeta() {
    document.title = S.meta.title;
    setMeta("name", "description", S.meta.description);
    setMeta("property", "og:title", S.meta.title);
    setMeta("property", "og:description", S.meta.description);
    setMeta("property", "og:image", S.meta.ogImage);
    setMeta("name", "theme-color", (S.theme && S.theme.paper) || S.meta.themeColor);
  }

  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
    if (!items.length) return;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach(function (item) { item.classList.add("is-revealed"); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    items.forEach(function (item) { observer.observe(item); });
  }

  function initScrollEffects() {
    var topbar = document.querySelector("[data-topbar]");
    var hero = document.getElementById("hero");
    var timeline = document.querySelector("[data-timeline]");
    var darkSections = Array.prototype.slice.call(document.querySelectorAll('[data-theme="dark"]'));
    var parallaxItems = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
    var ticking = false;

    function updateHeader() {
      if (!topbar) return;
      var y = window.pageYOffset || document.documentElement.scrollTop;
      var heroHeight = hero ? hero.offsetHeight : 700;
      var threshold = Math.min(520, heroHeight * 0.55);
      topbar.classList.toggle("is-visible", y > threshold);
      topbar.classList.toggle("is-scrolled", y > 32);

      var probe = y + 30;
      var onDark = darkSections.some(function (section) {
        return probe >= section.offsetTop && probe < section.offsetTop + section.offsetHeight;
      });
      topbar.classList.toggle("is-on-dark", onDark);

      var max = document.documentElement.scrollHeight - window.innerHeight;
      var progress = max > 0 ? clamp(y / max, 0, 1) : 0;
      topbar.style.setProperty("--scroll-progress", progress.toFixed(4));
    }

    function updateParallax() {
      if (prefersReduced) return;
      var viewport = window.innerHeight;
      parallaxItems.forEach(function (element) {
        var rect = element.getBoundingClientRect();
        if (rect.bottom < -160 || rect.top > viewport + 160) return;
        var speed = parseFloat(element.getAttribute("data-parallax")) || 0.05;
        var offset = (rect.top + rect.height / 2 - viewport / 2) * -speed;
        element.style.setProperty("--parallax-y", clamp(offset, -28, 28).toFixed(2) + "px");
      });
    }

    function updateTimeline() {
      if (!timeline) return;
      var rect = timeline.getBoundingClientRect();
      var progress = clamp((window.innerHeight * 0.62 - rect.top) / rect.height, 0, 1);
      timeline.style.setProperty("--timeline-progress", (progress * 100).toFixed(2) + "%");
    }

    function update() {
      updateHeader();
      updateParallax();
      updateTimeline();
      ticking = false;
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateHeader();
    updateParallax();
    updateTimeline();
  }

  function markReady() {
    document.documentElement.classList.add("is-ready");
  }

  /* --- Копирование оттенков ------------------------------------------------ */
  function legacyCopy(value) {
    try {
      var area = document.createElement("textarea");
      area.value = value;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      var copied = document.execCommand("copy");
      document.body.removeChild(area);
      return copied;
    } catch (error) {
      return false;
    }
  }

  function copyText(value) {
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      return navigator.clipboard.writeText(value).then(
        function () { return true; },
        function () { return legacyCopy(value); }
      );
    }
    return Promise.resolve(legacyCopy(value));
  }

  function initPaletteCopy() {
    var hint = document.querySelector("[data-palette-hint]");
    var defaultHint = hint ? hint.textContent : "";
    var timer = 0;

    Array.prototype.forEach.call(document.querySelectorAll("[data-copy]"), function (button) {
      button.addEventListener("click", function () {
        var value = button.getAttribute("data-copy");
        copyText(value).then(function (copied) {
          if (!hint) return;
          hint.textContent = copied
            ? "HEX " + value + " скопирован"
            : "HEX " + value + " — скопируйте вручную";
          hint.style.opacity = "1";
          window.clearTimeout(timer);
          timer = window.setTimeout(function () {
            hint.textContent = defaultHint;
            hint.style.opacity = "";
          }, 2400);
        });
      });
    });
  }

  /* --- Анкета -------------------------------------------------------------- */
  function initRsvp() {
    var frame = document.querySelector("[data-rsvp]");
    if (!frame) return;

    var iframe = frame.querySelector("iframe");
    var loader = frame.querySelector("[data-rsvp-loader]");
    var success = frame.querySelector("[data-rsvp-success]");
    var successTitle = frame.querySelector("[data-rsvp-success-title]");
    var edit = frame.querySelector("[data-rsvp-edit]");
    var notice = frame.querySelector("[data-rsvp-notice]");
    if (!iframe || !success) return;

    var loads = 0;
    var interacted = false;
    var interactedAt = 0;
    var readyAt = 0;
    var succeeded = false;
    var loaderHidden = false;
    var formReady = false;

    function hideLoader() {
      if (loaderHidden || !loader) return;
      loaderHidden = true;
      loader.classList.add("is-hidden");
    }

    function showNotice() {
      hideLoader();
      if (!notice || formReady) return;
      notice.hidden = false;
    }

    function hideNotice() {
      if (notice) notice.hidden = true;
    }

    function markInteraction() {
      if (interacted) return;
      interacted = true;
      interactedAt = Date.now();
    }

    function showSuccess() {
      if (succeeded) return;
      succeeded = true;
      frame.classList.add("is-submitted");
      success.hidden = false;
      window.requestAnimationFrame(function () {
        success.classList.add("is-visible");
      });
      if (successTitle) {
        try {
          successTitle.focus({ preventScroll: true });
        } catch (error) {
          successTitle.focus();
        }
      }
      try {
        success.scrollIntoView({
          behavior: prefersReduced ? "auto" : "smooth",
          block: "center",
        });
      } catch (error) {
        success.scrollIntoView();
      }
    }

    iframe.addEventListener("load", function () {
      loads += 1;
      if (loads === 1) {
        readyAt = Date.now();
        return;
      }
      if (!interacted || succeeded) return;
      var sinceReady = Date.now() - readyAt;
      var sinceTouch = Date.now() - interactedAt;
      if (sinceReady > 2500 && sinceTouch > 1200) showSuccess();
    });

    // Яндекс Форма сообщает реальную высоту, когда её интерфейс готов.
    window.addEventListener("message", function (event) {
      var payload = event.data;
      if (typeof payload === "string") {
        try {
          payload = JSON.parse(payload);
        } catch (error) {
          return;
        }
      }
      var height = payload && (payload["iframe-height"] || payload.iframeHeight);
      if (height) {
        iframe.style.height = parseInt(height, 10) + "px";
        formReady = true;
        hideLoader();
        hideNotice();
      }
    });

    iframe.addEventListener("focus", markInteraction);
    iframe.addEventListener("mouseenter", markInteraction);

    window.addEventListener("blur", function () {
      window.setTimeout(function () {
        if (document.activeElement === iframe) markInteraction();
      }, 0);
    });

    document.addEventListener(
      "pointerdown",
      function (event) {
        if (event.target === iframe) markInteraction();
      },
      true
    );

    if (edit) {
      edit.addEventListener("click", function () {
        succeeded = false;
        interacted = false;
        interactedAt = 0;
        loads = 0;
        readyAt = 0;
        frame.classList.remove("is-submitted");
        success.classList.remove("is-visible");
        success.hidden = true;
        if (loader) {
          loader.classList.remove("is-hidden");
          loaderHidden = false;
        }
        try {
          var url = new URL(iframe.getAttribute("src"), window.location.href);
          url.searchParams.set("_again", String(Date.now()));
          iframe.src = url.toString();
        } catch (error) {
          iframe.src = iframe.getAttribute("src");
        }
        try {
          iframe.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
        } catch (error) {
          iframe.scrollIntoView();
        }
      });
    }

    if (window.location.protocol === "file:") {
      window.setTimeout(showNotice, 2200);
    } else {
      window.setTimeout(function () {
        if (!formReady) showNotice();
      }, 10000);
    }

    var embedScript = S.rsvp.form.embedScript;
    if (embedScript) {
      var script = document.createElement("script");
      script.src = embedScript;
      script.async = true;
      document.body.appendChild(script);
    }
  }

  /* --- Boot ---------------------------------------------------------------- */
  function whenFontsReady() {
    if (prefersReduced) {
      markReady();
      return;
    }

    var fallback = new Promise(function (resolve) {
      window.setTimeout(resolve, 800);
    });

    if (document.fonts && document.fonts.ready) {
      Promise.race([document.fonts.ready, fallback]).then(function () {
        window.requestAnimationFrame(markReady);
      });
    } else {
      fallback.then(function () {
        window.requestAnimationFrame(markReady);
      });
    }
  }

  function boot() {
    applyPalette();
    applyMeta();

    var root = document.getElementById("app");
    if (!root) return;
    root.innerHTML = renderApp();

    initReveal();
    initPaletteCopy();
    initRsvp();
    initScrollEffects();
    whenFontsReady();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
