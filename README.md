# Umesh Lahudkar | Unity Game Developer Portfolio

Portfolio of Umesh Lahudkar, a Unity game developer based in Navi Mumbai, India, with 4+ years of experience building 2D and 3D mobile games for Android and iOS, including live multiplayer titles.

**Live site:** https://umeshlahudkar.github.io/Portfolio/

The site is plain HTML, CSS and JavaScript. There is no framework and no build step, and it is hosted on GitHub Pages.

## What is on the site

The home page has these sections:

- **Introduction**: who I am and a quick way to the projects and contact details.
- **About me**: a short bio and key facts.
- **Skills & Expertise**: game development, architecture and design, backend and multiplayer, performance optimization, platforms and tools.
- **Projects**: professional and personal games. Each card opens a project page with an overview, what I worked on, screenshots or video, and store links.
- **Experience**: Dot9 Games, Frolicode Games and earlier work.
- **Education**: Outscal, B.E. Electrical Engineering, HSC and SSC.
- **Contact**: email, LinkedIn, GitHub and the resume PDF.

### Projects featured

| Game | Studio | Type |
| --- | --- | --- |
| FAU-G: Domination | Dot9 Games | Multiplayer FPS |
| Hanuman Ansh: Bajrangbali Run | Dot9 Games | Endless runner |
| Chapter26 | Dot9 Games | Multi-game app |
| Blockomania | Frolicode Games | 2D puzzle |
| Projectile: Archery | Frolicode Games | 2D turn-based multiplayer |
| Connect Path | Personal | 2D puzzle |
| Checkers King | Personal | Checkers with online play |

## Folder structure

```
index.html              Home page
project.html            Project detail page, filled in from js/projects-data.js (project.html?p=<slug>)
css/
  styles.css            All styles and design tokens
js/
  projects-data.js      All project content: edit this file to change cards and project pages
  script.js             Builds the project cards on the home page
  project.js            Builds the project detail page and the screenshot viewer
  nav.js                Sidebar menu and scroll highlighting
  scroller.js           Horizontal scrolling rows (arrows, drag and momentum)
assets/
  brand/                Favicons and the link-preview image (og-image.png)
  docs/                 Resume PDF (Resume_UmeshLahudkar.pdf)
  games/<slug>/         Icons, screenshots and key art for each project
tools/
  preview.bat           Starts a local server and opens the site
  resume/
    resume.html         Source of the one-page resume
    build.bat           Builds the resume PDF from resume.html
```

## Run it locally

Double-click `tools/preview.bat`, or run this in the project folder:

```
python -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` straight from disk also works, but embedded YouTube videos will not play that way.

## Edit the site

**Add or change a project**

1. Put its images in `assets/games/<slug>/`.
2. Add or edit its entry in `js/projects-data.js`. The fields are described in the comment at the top of that file.

**Change text on the home page** (About, Skills, Experience, Education, Contact): edit `index.html`.

**Change colours, spacing or fonts**: edit the design tokens at the top of `css/styles.css`.

## Update the resume

The resume is a one-page, ATS-friendly PDF (one column, standard headings, real text, no tables or images) built from HTML.

1. Edit `tools/resume/resume.html`.
2. Run `tools/resume/build.bat`. It uses Chrome in headless mode and writes `assets/docs/Resume_UmeshLahudkar.pdf`, the file the site's Resume buttons open.
3. Check that the PDF is still exactly one page.

## Deploy

The site is served from the `master` branch (root folder) with GitHub Pages. To publish a change, commit it and push:

```
git add -A
git commit -m "Describe the change"
git push
```

GitHub redeploys automatically, usually within a couple of minutes. Pages is configured under Settings, then Pages in the repository.

## Notes

- The link-preview image (`og:image`) uses the full published address, so it only works once the site is live at the URL above. If the address changes, update it in `index.html` and `project.html`.
- The resume PDF contains the portfolio address. If the address changes, update `tools/resume/resume.html` and rebuild the PDF.
