// Sidebar menu.
//  - Wide screens (1280px and up): open by default, and the page makes room for it.
//  - Narrower screens: closed by default; it slides over the page with a dimmed backdrop.
//  - The three-line button opens and closes it everywhere. On wide screens the choice is remembered.
(function () {
  var root = document.documentElement;
  var WIDE = window.matchMedia("(min-width: 1280px)");
  var STORE_KEY = "portfolio-sidebar";

  function remembered() {
    try { return window.localStorage.getItem(STORE_KEY); } catch (e) { return null; }
  }
  function remember(value) {
    try { window.localStorage.setItem(STORE_KEY, value); } catch (e) { /* storage may be blocked */ }
  }
  function defaultOpen() { return WIDE.matches && remembered() !== "closed"; }

  // Decide before the first paint so the page does not jump or flash.
  root.classList.add("js");
  if (defaultOpen()) root.classList.add("nav-open");

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.getElementById("menuBtn");
    var nav = document.getElementById("siteNav");
    if (!button || !nav) return;

    var scrim = document.createElement("div");
    scrim.className = "nav-scrim";
    document.body.appendChild(scrim);

    function isOpen() { return root.classList.contains("nav-open"); }
    function setOpen(open) {
      root.classList.toggle("nav-open", open);
      button.setAttribute("aria-expanded", String(open));
    }
    setOpen(isOpen());

    // Switch the slide animation on only after the first paint, so the page does not animate on load.
    window.setTimeout(function () { root.classList.add("nav-ready"); }, 60);

    button.addEventListener("click", function () {
      var open = !isOpen();
      setOpen(open);
      if (WIDE.matches) remember(open ? "open" : "closed");
    });

    // Narrow screens: the sidebar is an overlay, so it closes after a choice, a tap outside, or Escape.
    nav.addEventListener("click", function (event) {
      if (!WIDE.matches && event.target.closest("a")) setOpen(false);
    });
    scrim.addEventListener("click", function () { setOpen(false); });
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || WIDE.matches || !isOpen()) return;
      var inside = nav.contains(document.activeElement);
      setOpen(false);
      if (inside) button.focus();
    });
    // Tabbing out of the open overlay closes it instead of leaving it hanging over the page.
    nav.addEventListener("focusout", function (event) {
      if (WIDE.matches || !isOpen()) return;
      if (!nav.contains(event.relatedTarget) && event.relatedTarget !== button) setOpen(false);
    });
    // Crossing the width threshold goes back to that size's default.
    var onWidthChange = function () { setOpen(defaultOpen()); };
    if (WIDE.addEventListener) WIDE.addEventListener("change", onWidthChange);
    else if (WIDE.addListener) WIDE.addListener(onWidthChange);

    // Highlight the link for the section you are reading (home page only).
    var links = {};
    Array.prototype.forEach.call(nav.querySelectorAll(".snav a"), function (a) {
      var hash = a.getAttribute("href").split("#")[1];
      if (hash && document.getElementById(hash)) links[hash] = a;
    });
    var ids = Object.keys(links);
    if (ids.length && "IntersectionObserver" in window) {
      var inView = {};
      var highlight = function () {
        // the first section (in page order) on the middle of the screen; none while the hero is showing
        var current = null;
        ids.forEach(function (id) { if (!current && inView[id]) current = id; });
        // the last section is short, so at the very bottom of the page it counts as the current one
        var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        if (atBottom) current = ids[ids.length - 1];
        ids.forEach(function (id) {
          links[id].classList.toggle("active", id === current);
          if (id === current) links[id].setAttribute("aria-current", "location");
          else links[id].removeAttribute("aria-current");
        });
      };
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) { inView[entry.target.id] = entry.isIntersecting; });
        highlight();
      }, { rootMargin: "-45% 0px -50% 0px" }); // a section counts when it crosses the middle of the screen
      ids.forEach(function (id) { observer.observe(document.getElementById(id)); });
      window.addEventListener("scroll", highlight, { passive: true });
    }
  });
})();
