(function () {
  "use strict";

  var toggleBtn = document.querySelector(".nav-toggle");
  var navMenu = document.getElementById("primary-nav");
  var header = document.querySelector(".site-header");
  var desktopLayout = window.matchMedia("(min-width: 60rem)");
  var sectionLinks = Array.prototype.slice.call(
    document.querySelectorAll('.site-header a[href^="#"]')
  );

  function getTranslation(key) {
    if (window.PortfolioI18n && typeof window.PortfolioI18n.t === "function") {
      return window.PortfolioI18n.t(key);
    }
    return "";
  }

  function updateToggleLabel(isOpen) {
    if (!toggleBtn) return;
    var key = isOpen ? "a11y.menuClose" : "a11y.menuOpen";
    var label = getTranslation(key);
    if (label) {
      toggleBtn.setAttribute("aria-label", label);
    }
    toggleBtn.setAttribute("data-i18n-aria-label", key);
  }

  function setMenuOpen(isOpen) {
    if (!toggleBtn || !navMenu) return;
    toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    navMenu.classList.toggle("is-open", isOpen);
    updateToggleLabel(isOpen);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener("click", function () {
      var expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    navMenu.addEventListener("click", function (event) {
      if (event.target.closest("a[href^='#']")) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        closeMenu();
        toggleBtn.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (
        navMenu.classList.contains("is-open") &&
        header &&
        !header.contains(event.target)
      ) {
        closeMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (desktopLayout.matches && navMenu.classList.contains("is-open")) {
        closeMenu();
      }
    });

    document.addEventListener("portfolio:langchange", function () {
      var expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      updateToggleLabel(expanded);
    });
  }

  function setActiveLink(sectionId) {
    for (var i = 0; i < sectionLinks.length; i += 1) {
      var link = sectionLinks[i];
      var href = link.getAttribute("href");
      var isMatch = href === "#" + sectionId;

      if (isMatch) {
        link.setAttribute("aria-current", "location");
        link.classList.add("is-active");
      } else {
        link.removeAttribute("aria-current");
        link.classList.remove("is-active");
      }
    }
  }

  function setupSectionTracking() {
    var sections = Array.prototype.slice.call(
      document.querySelectorAll("main section[id]")
    );
    if (!sections.length) return;

    function resolveActiveSection() {
      var headerHeight = header ? header.offsetHeight : 0;
      var scrollPosition = window.scrollY + headerHeight + 36;
      var nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;

      if (nearBottom) {
        var targetId = window.location.hash.slice(1);
        var target = sections.find(function (section) { return section.id === targetId; });
        if (target && target.offsetTop > scrollPosition) {
          return target.id;
        }
        return sections[sections.length - 1].id;
      }

      var currentId = sections[0].id;
      for (var i = 0; i < sections.length; i += 1) {
        if (sections[i].offsetTop <= scrollPosition) {
          currentId = sections[i].id;
        }
      }
      return currentId;
    }

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        setActiveLink(resolveActiveSection());
        ticking = false;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("portfolio:langchange", onScroll);
    window.addEventListener("hashchange", function () {
      var hashId = window.location.hash.replace(/^#/, "");
      if (sections.some(function (section) { return section.id === hashId; })) {
        setActiveLink(hashId);
      } else {
        onScroll();
      }
    });

    for (var j = 0; j < sectionLinks.length; j += 1) {
      sectionLinks[j].addEventListener("click", function (event) {
        var href = event.currentTarget.getAttribute("href");
        if (href && href.charAt(0) === "#") {
          setActiveLink(href.slice(1));
        }
      });
    }

    setActiveLink(resolveActiveSection());
  }

  setupSectionTracking();
})();
