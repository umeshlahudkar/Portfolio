// Small helper: build an element without using innerHTML.
function el(tag, className, text) {
  var node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Build the picture area of a card: placeholder text behind, images on top.
function buildMedia(project) {
  var media = el("div", "media");
  media.setAttribute("data-label", project.title + " screenshot");
  var covers = project.cover || [];
  if (covers.length > 1) media.classList.add("strip");
  if (!covers.length) {
    // no pictures yet: show the initials, not a "missing image" label
    media.classList.add("empty");
    media.setAttribute("data-label", project.title.split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 3).toUpperCase());
  }
  covers.forEach(function (src) {
    var img = el("img");
    img.src = src;
    img.alt = "";
    img.loading = "lazy";
    img.onerror = function () { img.remove(); };
    media.appendChild(img);
  });
  return media;
}

function buildCard(project) {
  var card = el("a", "pcard");
  card.href = "project.html?p=" + encodeURIComponent(project.slug);
  card.appendChild(buildMedia(project));

  var body = el("div", "pbody");
  body.appendChild(el("p", "tag", project.kind));

  var title = el("div", "title");
  if (project.icon) {
    var icon = el("img", "icon");
    icon.src = project.icon;
    icon.alt = "";
    icon.onerror = function () { icon.remove(); };
    title.appendChild(icon);
  }
  title.appendChild(el("h3", null, project.title));
  body.appendChild(title);

  body.appendChild(el("p", "tagline", project.tagline));
  body.appendChild(el("span", "more", "View details →"));
  card.appendChild(body);
  return card;
}

function fillRail(id, group) {
  var rail = document.getElementById(id);
  if (!rail) return;
  window.PROJECTS.filter(function (p) { return p.group === group; })
    .forEach(function (p) { rail.appendChild(buildCard(p)); });
}

fillRail("professionalRail", "professional");
fillRail("projectsRail", "personal");

var year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
