# BZ Concept website

Editorial, responsive React/Vite website for BZ Concept — a strategic creative & innovation studio.

## Run locally

```bash
npm install
npm run dev
```

Build for deployment with `npm run build`, then preview the production build with `npm run preview`.

## Update content

- Contact details, social links, website URL and WhatsApp number: `src/config/siteConfig.js`
- Services: `src/content/services.js`
- About copy: `src/content/about.js`
- Portfolio projects: `src/content/projects.js`
- Navigation: `src/content/navigation.js`

To add a project, add one object to `projects.js`, add its cover/gallery assets under `public/assets/images/portfolio/`, and reference those paths in the object. The reusable gallery and detail layouts will render it automatically.

## Replace assets

Use `public/assets/` as the central asset library. Replace `bz-mark-placeholder.svg` with the approved BZ Concept logo treatment when supplied. Placeholder project SVGs are intentionally neutral and labelled; replace them with real approved work when available. See `public/assets/README.md` for organisation guidance.

## Notes

The site uses a static frontend only. Primary enquiries open WhatsApp in a new tab with a pre-filled message. Replace the clearly labelled placeholder contact values before launch. The app includes reduced-motion support, responsive navigation, semantic headings, lazy-ready image structure, and reusable content-driven service/project components.
