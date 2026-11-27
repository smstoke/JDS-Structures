# JDS Structures website

Static site for JDS Structures (post frame shops, pole barns, lean-tos and welding, North Idaho),
built with [Eleventy](https://www.11ty.dev/) and hosted on Namecheap.

## Work on it
```bash
npm install
```
```bash
npm start
```
Opens a live-reloading preview at http://localhost:8080. `npm run build` writes the finished site to `_site/`.

## Layout
- `src/_data/site.json`: business name, domain, phone, email, address, form endpoint. Change these in one place.
- `src/_data/business.js`: the site-wide `GeneralContractor` JSON-LD block.
- `src/_includes/layouts/base.njk`: the shared `<head>` (title, description, canonical, Open Graph, schema), header and footer.
- `src/_includes/partials/`: header, footer, breadcrumb, analytics.
- `src/*.njk`: pages. Front matter sets `title`, `description`, `breadcrumbs`, `heroImage`, `noindex`.
- `src/assets/`: `css/site.css`, `js/main.js`, images (WebP).
- `src/.htaccess`: HTTPS, clean URLs and 301s from the old site's URLs.
- `src/sitemap.njk`, `src/robots.njk`: generated `sitemap.xml` and `robots.txt`.
- `_mirror/`: raw HTML snapshot of the old site (reference only, not deployed).
- `TODO-confirm.md`: facts waiting on Josh. Nothing on it is published as fact.

## Deploy
Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and uploads `_site/` to
Namecheap over FTPS once the `FTP_SERVER`, `FTP_USERNAME` and `FTP_PASSWORD` repository secrets are set.

## Quote form
Posts to [FormSubmit](https://formsubmit.co) at the address in `site.json`. The first submission sends an
activation email; click it once and later submissions arrive normally. Don't rename form fields.
