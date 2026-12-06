# Umesh Lahudkar, Unity Game Developer: Portfolio

A static portfolio site (plain HTML, CSS and JavaScript, no build step), hosted on GitHub Pages.

## Folder structure

```
index.html            Home page (About, projects, skills, experience, education, contact)
project.html          Project detail page, filled in from js/projects-data.js (project.html?p=<slug>)
css/
  styles.css          All styles and design tokens
js/
  projects-data.js    All project content: edit this file to change cards and project pages
  script.js           Builds the project cards on the home page
  project.js          Builds the project detail page and the screenshot viewer
  nav.js              Sidebar menu and scroll highlighting
  scroller.js         Horizontal scrolling rows (arrows, drag and momentum)
assets/
  brand/              Favicons and the link-preview image (og-image.png)
  docs/               Resume PDF
  games/<slug>/       Icons, screenshots and key art for each project
tools/
  preview.bat         Starts a local server and opens the site (needed for YouTube embeds)
```

## Preview locally

Double-click `tools/preview.bat`, or run `python -m http.server 8000` in this folder and open
http://localhost:8000. Opening `index.html` straight from disk works, but YouTube videos will not play.

## Add or edit a project

1. Put its images in `assets/games/<slug>/`.
2. Add or edit an entry in `js/projects-data.js` (the fields are described at the top of that file).
