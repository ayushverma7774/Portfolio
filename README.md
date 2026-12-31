# Ayush Verma: portfolio

**Live site: https://ayushverma7774.github.io/Portfolio/**

[![The opening screen: text writes itself out beside a portrait while a landscape of light moves behind it](docs/screenshots/preview.webp)](https://ayushverma7774.github.io/Portfolio/)

A single-page portfolio in HTML, CSS and vanilla JavaScript, built with Vite. No frameworks or runtime dependencies.

## Screenshots

| Achievements | Projects |
| --- | --- |
| ![Hackathon award cards on a blue background](docs/screenshots/achievements.webp) | ![Project section with a working calculator demo](docs/screenshots/projects.webp) |

![Skills section, listing each skill with where it was used or learned](docs/screenshots/skills.webp)

### On a phone

![Three phone screens: the introduction, the portrait and the achievements](docs/screenshots/mobile.webp)

## Run it

Needs Node.js 20.19+ or 22.12+.

```
npm install
npm run dev       # local development with live reload
npm run build     # production files in dist/
npm run preview   # serve the production build locally
```

With XAMPP running, the latest build is at http://localhost/ayush-verma-portfolio/. Run `npm run build` after editing to update it.

`index.html` contains `{{slots}}` that Vite fills from the data files, so use the commands above instead of opening it directly.

## Edit content

| To change | Edit |
| --- | --- |
| Site address, email, profile links | `data/site.js` |
| Achievements, certifications, experience, education, languages, interests | `data/site.js` |
| Projects | `data/projects.js` |
| Skills | `data/skills.js` |
| Headline, introduction, section text | `index.html` |
| Colours, type, spacing | top of `assets/css/style.css` |

### Add a project

1. Put a screenshot in `assets/images/projects/` (WebP, about 1200 x 750).
2. Copy an entry in `data/projects.js` and change its details:

```js
{
  name: 'Project name',
  summary: 'One or two factual sentences.',
  tech: ['Only what the repo uses'],
  repo: 'https://github.com/ayushverma7774/repo-name',
  live: 'https://...',            // optional, only if it works
  image: { src: './assets/images/projects/name.webp', alt: 'What the screenshot shows', width: 1200, height: 750 },
  size: 'half',                   // 'half' or 'wide'
},
```

### Replace the profile photo

The hero uses a cut-out: a square photo with a transparent background. Save the new one over both files in `assets/images/`:

- `ayush-verma-cutout.webp` (1024 x 1024)
- `ayush-verma-cutout-640.webp` (640 x 640)

`ayush-verma.webp` is the retouched original with its backdrop, kept for reference. Also replace `public/social-preview.jpg` (1200 x 630), the image shown when the link is shared.

### Motion

| File | What it does |
| --- | --- |
| `js/landscape.js` | WebGL landscape behind the hero |
| `js/stream.js` | Text that streams in, and the hero questions (answers are prewritten in `data/site.js`) |
| `js/cursor.js` | Custom cursor and floating characters, for mouse users |
| `js/motion.js` | Pause button and the reduced-motion setting |

### Update the pictures in this README

They are in `docs/screenshots/`. Save a new picture over the old one with the same name, or add another with:

```markdown
![What the picture shows](docs/screenshots/file-name.webp)
```

## Deploy

The site is published at https://ayushverma7774.github.io/Portfolio/ by `.github/workflows/deploy.yml`, which builds and deploys on every push to `main`. In the repository, **Settings > Pages > Source** must be **GitHub Actions**.

If the address changes, update `url` in `data/site.js`. The 2025 version of the site is in the `2025-version` branch.

## Still needed from Ayush

- Screenshots of the Android calculator and other projects, if available
- Hackathon project details, if they should be shown

## External services

None are required. There is no contact form, because one needs a form service or backend to deliver messages.

## Credits

Archivo typeface: SIL Open Font License (`assets/fonts/OFL.txt`). Platform icons: Simple Icons (CC0).
