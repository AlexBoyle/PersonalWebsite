# alexboyle.net

Website for Alex Boyle LLC, with Alex's portfolio and resume. Built with [Astro](https://astro.build).

## Work on it

```sh
npm ci
git config core.hooksPath .githooks   # once: runs the privacy check before each commit
npm run dev
```

| What | Where |
|---|---|
| Services, contact, navigation, skills | `src/data/site.ts` |
| Projects | `src/data/projects.ts` |
| Experience page content | `src/data/experience.json` |
| Pages | `src/pages/` |
| Resume source | `resume/*.tex` |

`npm run resume` rebuilds the public `Resume.pdf` from `resume/Resume_Arch.tex`. It leaves out the phone number and uses the business email.

## Checks

- `npm run check`: types and templates
- `npm run build && npm run check:site`: links and required files
- `npm run check:privacy`: phone numbers and unapproved emails (needs `pdftotext`)

## Deploy

Pushing to `integration` runs `.github/workflows/deploy.yml`, which builds, checks and publishes to GitHub Pages. In the repo settings, Pages must use **GitHub Actions** as its source. The domain is set in `public/CNAME` and in those settings.

Private contact details go only in `resume/contact.tex`, which git ignores.
