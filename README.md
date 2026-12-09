# Mostafa Zaghlol — Portfolio

Personal portfolio built with **Angular 20** (standalone components, signals, zoneless change detection).
No UI libraries: custom SCSS design system, inline SVG icons. About 75 kB transferred on first load.

## Run locally

```bash
npm install
npm start          # http://localhost:4200
```

## Build for production

```bash
npm run build      # output: dist/portfolio/browser
```

## Edit content

All text, links, experience and projects are in **`src/app/data/portfolio.data.ts`**, so you don't need to touch any templates.

- **Add a project:** add an object to `PROJECTS`. Use `image: 'assets/projects/x.jpg'` for a screenshot,
  or `mockup: 'dashboard' | 'calendar' | 'exam' | 'shop' | 'roles' | 'blog'` for an illustrated preview.
  Add `video: '<YouTube id>'` to get a "Watch demo" button, and `wide: true` to make it span two columns.
- **Photo:** replace `public/assets/profile.jpg` (portrait, 4:5 ratio works best).
- **CV:** replace `public/assets/Mostafa_Zaghlol_CV.pdf`.
- **Years of experience:** calculated automatically from Aug 2022.

## Deploy (free options)

**Netlify / Vercel:** import the repo. Build command `npm run build`, publish directory `dist/portfolio/browser`.

**GitHub Pages:**

```bash
npx ng build --base-href /<repo-name>/
npx angular-cli-ghpages --dir=dist/portfolio/browser
```

(For a `<username>.github.io` repo, use `--base-href /`.)

## Structure

```
src/app/
  data/portfolio.data.ts     ← all content
  shared/                    ← icon set, reveal & count-up directives, theme service
  components/
    navbar  hero  about  skills  experience
    projects (grid, filters, modal, illustrated mockups)
    education  contact  footer
```
