(function () {
  "use strict";

  var SUPPORTED_LANGS = ["kk", "ru", "en"];
  var DEFAULT_LANG = "ru";
  var STORAGE_KEY = "portfolio_lang";
  var currentLang = DEFAULT_LANG;
  var languageNotice = document.getElementById("language-notice");

  function isSupported(lang) {
    return typeof lang === "string" && SUPPORTED_LANGS.indexOf(lang) !== -1;
  }

  function normalizeLang(lang) {
    if (typeof lang !== "string") return null;
    var trimmed = lang.trim().toLowerCase();
    return isSupported(trimmed) ? trimmed : null;
  }

  function getUrlLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      return params.get("lang");
    } catch (err) {
      return null;
    }
  }

  function getStoredLang() {
    try {
      return normalizeLang(window.localStorage.getItem(STORAGE_KEY));
    } catch (err) {
      return null;
    }
  }

  function saveStoredLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      // Ignore storage errors (e.g. private browsing or restricted storage).
    }
  }

  function syncUrlLang(lang) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.toString());
    } catch (err) {
      // Ignore URL update errors on restricted schemes.
    }
  }

  function getByPath(source, path) {
    if (!source || typeof path !== "string") return undefined;
    var parts = path.split(".");
    var current = source;
    for (var i = 0; i < parts.length; i += 1) {
      if (current === null || current === undefined || typeof current !== "object") {
        return undefined;
      }
      current = current[parts[i]];
    }
    return typeof current === "string" ? current : undefined;
  }

  function translate(lang, key) {
    var dict = window.TRANSLATIONS || {};
    var value = getByPath(dict[lang], key);
    if (value !== undefined) return value;

    var fallback = getByPath(dict[DEFAULT_LANG], key);
    return fallback !== undefined ? fallback : "";
  }

  function applyTranslations(lang) {
    var scrollX = window.scrollX;
    var scrollY = window.scrollY;

    document.documentElement.setAttribute("lang", lang);
    document.title = translate(lang, "meta.title");

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", translate(lang, "meta.description"));
    }

    var textNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i += 1) {
      var node = textNodes[i];
      var key = node.getAttribute("data-i18n");
      if (key) {
        var text = translate(lang, key);
        if (text) {
          node.textContent = text;
        }
      }
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria-label]");
    for (var j = 0; j < ariaNodes.length; j += 1) {
      var ariaNode = ariaNodes[j];
      var ariaKey = ariaNode.getAttribute("data-i18n-aria-label");
      if (ariaKey) {
        ariaNode.setAttribute("aria-label", translate(lang, ariaKey));
      }
    }

    var altNodes = document.querySelectorAll("[data-i18n-alt]");
    for (var k = 0; k < altNodes.length; k += 1) {
      var altNode = altNodes[k];
      var altKey = altNode.getAttribute("data-i18n-alt");
      if (altKey) {
        altNode.setAttribute("alt", translate(lang, altKey));
      }
    }

    var buttons = document.querySelectorAll("[data-lang]");
    for (var m = 0; m < buttons.length; m += 1) {
      var btn = buttons[m];
      var isActive = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
      btn.classList.toggle("is-active", isActive);
    }

    window.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" });
  }

  function setLang(nextLang, options) {
    var lang = normalizeLang(nextLang) || DEFAULT_LANG;
    var opts = options || {};
    currentLang = lang;

    applyTranslations(lang);

    if (opts.persist !== false) {
      saveStoredLang(lang);
    }
    if (opts.syncUrl !== false) {
      syncUrlLang(lang);
    }

    document.dispatchEvent(
      new CustomEvent("portfolio:langchange", {
        detail: { lang: lang }
      })
    );
  }

  function bindLanguageButtons() {
    var switcher = document.querySelector(".lang-switcher");
    if (!switcher) return;

    switcher.addEventListener("click", function (event) {
      var button = event.target.closest("[data-lang]");
      if (!button) return;

      var targetLang = button.getAttribute("data-lang");
      var hasNotice = languageNotice && !languageNotice.hidden;
      if (!isSupported(targetLang) || (targetLang === currentLang && !hasNotice)) return;

      if (languageNotice) {
        languageNotice.hidden = true;
      }

      setLang(targetLang, { persist: true, syncUrl: true });
    });
  }

  window.PortfolioI18n = {
    t: function (key) {
      return translate(currentLang, key);
    },
    getLang: function () {
      return currentLang;
    },
    setLang: setLang
  };

  var requestedLang = getUrlLang();
  var supportedUrlLang = normalizeLang(requestedLang);
  var initialLang = supportedUrlLang || getStoredLang() || DEFAULT_LANG;
  setLang(initialLang, { persist: false, syncUrl: false });
  if (languageNotice && requestedLang !== null && !supportedUrlLang) {
    languageNotice.hidden = false;
  }
  bindLanguageButtons();
})();
