(function () {
  // ── Custom cursor (pointer devices only) ──────────────────────────────
  if (window.matchMedia("(pointer:fine)").matches) {
    var cur = document.getElementById("cur");
    var ring = document.getElementById("ring");
    var mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener("mousemove", function (e) { mx = e.clientX; my = e.clientY; });
    (function tick() {
      cur.style.left = mx + "px"; cur.style.top = my + "px";
      rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
      ring.style.left = rx + "px"; ring.style.top = ry + "px";
      requestAnimationFrame(tick);
    })();
    document.querySelectorAll("a, button, .sk-tag, .faq-q").forEach(function (el) {
      el.addEventListener("mouseenter", function () { ring.style.width = "56px"; ring.style.height = "56px"; ring.style.opacity = "0.8"; });
      el.addEventListener("mouseleave", function () { ring.style.width = "36px"; ring.style.height = "36px"; ring.style.opacity = "0.5"; });
    });
  }

  // ── Hamburger / mobile drawer ──────────────────────────────────────────
  var burger = document.getElementById("burger");
  var drawer = document.getElementById("drawer");
  window.closeDrawer = function () {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };
  if (burger) {
    burger.addEventListener("click", function () {
      var o = drawer.classList.toggle("open");
      drawer.setAttribute("aria-hidden", String(!o));
      burger.setAttribute("aria-expanded", String(o));
      burger.classList.toggle("open", o);
      document.body.style.overflow = o ? "hidden" : "";
    });
  }

  // ── Site nav (#about, #contact, …): scroll without leaving a #hash in
  // the URL. Scoped to .js-anchor-nav only — content anchors like a blog
  // post's table of contents keep normal, shareable #hash links.
  function jumpToSection(id, behavior) {
    var el = document.getElementById(id);
    if (!el) return false;
    el.scrollIntoView({ behavior: behavior || "smooth", block: "start" });
    return true;
  }
  document.querySelectorAll("a.js-anchor-nav").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href").split("#")[1];
      if (id && jumpToSection(id)) {
        e.preventDefault();
        history.replaceState(null, "", location.pathname + location.search);
      }
    });
  });
  // Landed here via a /#section link from another page — scroll to it,
  // then drop the hash, but only for a known nav section (.anchor-section);
  // a content anchor (e.g. a shared TOC link) keeps its hash in the URL.
  if (location.hash) {
    var landingEl = document.getElementById(location.hash.slice(1));
    if (landingEl && landingEl.classList.contains("anchor-section")) {
      window.addEventListener("load", function () {
        if (jumpToSection(landingEl.id, "auto")) {
          history.replaceState(null, "", location.pathname + location.search);
        }
      });
    }
  }

  // ── Scroll-reveal (progressive enhancement) ────────────────────────────
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, i) {
      if (entry.isIntersecting) {
        setTimeout(function () { entry.target.classList.add("vis"); }, i * 80);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(".will-animate").forEach(function (el) { io.observe(el); });

  // ── Active nav on scroll ────────────────────────────────────────────────
  var secs = Array.prototype.slice.call(document.querySelectorAll("section[id]"));
  var navAs = Array.prototype.slice.call(document.querySelectorAll(".nav-list a"));
  window.addEventListener("scroll", function () {
    var y = window.scrollY + 140, cur2 = "";
    secs.forEach(function (s) { if (y >= s.offsetTop) cur2 = s.id; });
    navAs.forEach(function (a) {
      var act = a.getAttribute("href") === "/#" + cur2 || a.getAttribute("href") === "#" + cur2;
      a.classList.toggle("active", act);
      a.setAttribute("aria-current", act ? "page" : "false");
    });
  }, { passive: true });

  // ── Blog post: reading progress + table-of-contents scroll-spy ─────────
  var progressBar = document.getElementById("readProgress");
  var article = document.querySelector(".post-layout .prose");
  if (progressBar && article) {
    var siteNav = document.querySelector(".site-nav");
    if (siteNav) progressBar.style.top = siteNav.offsetHeight + "px";
    var updateProgress = function () {
      var total = article.offsetHeight - window.innerHeight;
      var scrolled = window.scrollY - article.offsetTop + 160;
      var pct = total > 0 ? Math.min(Math.max(scrolled / total, 0), 1) * 100 : 0;
      progressBar.style.width = pct + "%";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".post-toc a"));
  if (tocLinks.length) {
    var tocTargets = tocLinks
      .map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); })
      .filter(Boolean);
    window.addEventListener("scroll", function () {
      var y = window.scrollY + 160, activeId = "";
      tocTargets.forEach(function (t) { if (y >= t.offsetTop) activeId = t.id; });
      tocLinks.forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + activeId);
      });
    }, { passive: true });
  }

  // ── Copy link (blog post sidebar) ───────────────────────────────────────
  document.querySelectorAll("[data-copy-url]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      navigator.clipboard.writeText(location.href).then(function () {
        var original = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(function () { btn.textContent = original; }, 1800);
      });
    });
  });

  // ── FAQ accordion ───────────────────────────────────────────────────────
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.closest(".faq-item");
      var wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(function (i) { i.classList.remove("open"); });
      if (!wasOpen) item.classList.add("open");
    });
    q.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); q.click(); }
    });
  });
})();
