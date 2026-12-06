function el(tag, className, text) {
  var node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function hideOnError(img) { img.onerror = function () { img.remove(); }; }

function section(heading) {
  var s = el("section", "psec");
  s.appendChild(el("h2", null, heading));
  return s;
}

var ARROW_LEFT = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
var ARROW_RIGHT = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>';
var CLOSE_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

// Screenshot viewer: opens on the same page; Esc closes, arrow keys or buttons move between shots.
var lightbox = (function () {
  var dialog, image, prevButton, nextButton, links = [], index = 0, opener;

  function iconButton(className, label, svg) {
    var button = el("button", "sbtn " + className);
    button.type = "button";
    button.setAttribute("aria-label", label);
    button.innerHTML = svg;
    return button;
  }
  function show(n) {
    index = (n + links.length) % links.length;
    opener = links[index]; // focus returns to the thumbnail you finished on
    image.src = links[index].href;
    image.alt = links[index].querySelector("img").alt;
  }
  function build() {
    dialog = el("dialog", "lightbox");
    dialog.setAttribute("aria-label", "Screenshot viewer");
    image = el("img");
    var close = iconButton("lb-close", "Close", CLOSE_ICON);
    prevButton = iconButton("lb-prev", "Previous screenshot", ARROW_LEFT);
    nextButton = iconButton("lb-next", "Next screenshot", ARROW_RIGHT);
    close.addEventListener("click", function () { dialog.close(); });
    prevButton.addEventListener("click", function () { show(index - 1); });
    nextButton.addEventListener("click", function () { show(index + 1); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
    dialog.addEventListener("close", function () {
      document.documentElement.style.overflow = ""; // let the page scroll again
      if (opener) opener.focus();
    });
    dialog.appendChild(image);
    dialog.appendChild(close);
    dialog.appendChild(prevButton);
    dialog.appendChild(nextButton);
    document.body.appendChild(dialog);
  }
  return function (list, n) {
    // very old browsers have no <dialog>: just open the full image instead
    if (typeof HTMLDialogElement !== "function") { window.location.href = list[n].href; return; }
    if (!dialog) build();
    links = list;
    prevButton.hidden = nextButton.hidden = list.length < 2; // nothing to step through with one image
    show(n);
    document.documentElement.style.overflow = "hidden"; // stop the page scrolling behind the viewer
    dialog.showModal();
  };
})();

function buildGallery(project) {
  var row = el("div", "gallery");
  var links = [];
  var total = project.gallery.length;
  project.gallery.forEach(function (src, n) {
    var a = el("a");
    a.href = src; // with scripting off, the link still opens the full image
    var img = el("img");
    img.src = src;
    img.alt = project.title + " screenshot " + (n + 1) + " of " + total;
    img.loading = n < 3 ? "eager" : "lazy";
    if (project.shotRatio) img.style.aspectRatio = project.shotRatio; // reserves space so the row doesn't jump as images load
    hideOnError(img);
    a.appendChild(img);
    a.addEventListener("click", function (e) {
      e.preventDefault();
      lightbox(links, links.indexOf(a));
    });
    links.push(a);
    row.appendChild(a);
  });
  return row;
}

function renderNotFound(app) {
  document.title = "Project not found | Umesh Lahudkar";
  app.appendChild(el("h1", null, "Project not found"));
  app.appendChild(el("p", "summary", "That project doesn't exist. Use the link above to go back."));
}

function renderProject(app, project, index) {
  document.title = project.title + " | Umesh Lahudkar";

  // "Back" returns to the section this project belongs to
  var back = document.getElementById("backLink");
  if (back) {
    back.href = "index.html#" + (project.group === "personal" ? "projects" : "professional");
    back.textContent = "← " + (project.group === "personal" ? "Personal projects" : "Professional projects");
  }

  var leadWithGallery = false;

  // Header: icon, kind, title, role line, tagline
  var head = el("div", "phead");
  if (project.icon) {
    var icon = el("img", "picon");
    icon.src = project.icon;
    icon.alt = "";
    hideOnError(icon);
    head.appendChild(icon);
  }
  var titles = el("div");
  titles.appendChild(el("p", "tag", project.kind));
  titles.appendChild(el("h1", null, project.title));
  if (project.role) {
    var roleLine = project.group === "professional" && project.company
      ? project.role + " at " + project.company
      : project.role + (project.company ? " · " + project.company : "");
    titles.appendChild(el("p", "prole", roleLine));
  }
  titles.appendChild(el("p", "summary", project.tagline));
  head.appendChild(titles);
  app.appendChild(head);

  // Links and store buttons
  var actions = el("div", "actions");
  if (project.soon) actions.appendChild(el("span", "soon", project.soon));
  (project.links || []).forEach(function (l) {
    var a = el("a", l.line ? "btn btn-line" : "btn", l.label);
    a.href = l.url;
    a.target = "_blank";
    a.rel = "noopener";
    actions.appendChild(a);
  });
  if (actions.childNodes.length) app.appendChild(actions);

  // Main visual: the gameplay video when there is one, otherwise the key art
  if (project.video) {
    var media = el("div", "pmedia");
    var watchUrl = "https://www.youtube.com/watch?v=" + encodeURIComponent(project.video);

    if (window.location.protocol === "file:") {
      // YouTube refuses to play embeds on pages opened straight from disk.
      media.appendChild(el("p", "ptext", "YouTube can't play inside a page opened straight from a file. Double-click preview.bat to see the video here, or watch it on YouTube."));
      var fallback = el("a", "btn btn-sm", "Watch on YouTube");
      fallback.href = watchUrl;
      fallback.target = "_blank";
      fallback.rel = "noopener";
      media.appendChild(fallback);
    } else {
      var frame = el("div", "pvideo");
      var iframe = el("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(project.video);
      iframe.title = project.title + " gameplay video";
      iframe.setAttribute("allow", "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen");
      iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      frame.appendChild(iframe);
      media.appendChild(frame);

      var more = el("p", "ptext pvideo-note");
      var link = el("a", null, "Watch on YouTube");
      link.href = watchUrl;
      link.target = "_blank";
      link.rel = "noopener";
      more.appendChild(link);
      media.appendChild(more);
    }
    app.appendChild(media);
  } else if (project.hero) {
    var hero = el("div", "phero");
    var himg = el("img");
    himg.src = project.hero;
    himg.alt = project.title + " key art";
    hideOnError(himg);
    hero.appendChild(himg);
    app.appendChild(hero);
  } else if (project.gallery && project.gallery.length) {
    // No video or key art: lead with the screenshots instead
    var lead = el("div", "pmedia");
    lead.appendChild(buildGallery(project));
    app.appendChild(lead);
    leadWithGallery = true;
  }

  // Quick facts (role and company are already in the header)
  var facts = el("dl", "pfacts");
  [
    ["Period", project.period],
    ["Status", project.status],
    ["Tech", (project.stack || []).join(", ")]
  ].forEach(function (pair) {
    if (!pair[1]) return;
    var row = el("div");
    row.appendChild(el("dt", null, pair[0]));
    row.appendChild(el("dd", null, pair[1]));
    facts.appendChild(row);
  });
  if (facts.childNodes.length) app.appendChild(facts);

  // Overview
  var overview = section("Overview");
  (project.overview || []).forEach(function (t) { overview.appendChild(el("p", "ptext", t)); });
  app.appendChild(overview);

  // What I worked on
  var worked = section("What I worked on");
  var list = el("ul", "plist");
  (project.worked || []).forEach(function (item) {
    var li = el("li");
    if (typeof item === "string") {
      li.textContent = item;
    } else {
      li.appendChild(el("strong", null, item.title));
      li.appendChild(el("span", null, item.text));
    }
    list.appendChild(li);
  });
  worked.appendChild(list);
  app.appendChild(worked);

  // Screenshots
  if (project.gallery && project.gallery.length && !leadWithGallery) {
    var shots = section(project.galleryTitle || "Screenshots");
    shots.appendChild(buildGallery(project));
    app.appendChild(shots);
  }

  // Previous / next project
  var all = window.PROJECTS;
  var prev = all[(index + all.length - 1) % all.length];
  var next = all[(index + 1) % all.length];
  var nav = el("nav", "pnav");
  [["← Previous", prev], ["Next →", next]].forEach(function (pair, i) {
    var a = el("a", i === 0 ? "pprev" : "pnext");
    a.href = "project.html?p=" + encodeURIComponent(pair[1].slug);
    a.appendChild(el("span", "pdir", pair[0]));
    a.appendChild(el("span", "pname", pair[1].title));
    nav.appendChild(a);
  });
  app.appendChild(nav);
}

(function () {
  var app = document.getElementById("app");
  var slug = new URLSearchParams(window.location.search).get("p");
  var index = -1;
  window.PROJECTS.forEach(function (p, i) { if (p.slug === slug) index = i; });
  if (index < 0) renderNotFound(app);
  else renderProject(app, window.PROJECTS[index], index);

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
