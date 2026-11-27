# Facts to confirm with Josh

Nothing on this list is published as fact. Each item says where it shows up once confirmed.

## Business details
- [ ] **Primary domain: jdsstructures.us or jdsstructures.net?** Does he own both? The site currently uses `.us` (`src/_data/site.json` → `url`). Once settled, turn on the domain redirect in `src/.htaccess` (section 2) and use the same domain on Google Business Profile and every listing.
- [ ] **Email domain.** josh@jdsstructures.net stays only if that is where his mail actually works.
- [ ] **Street address public or not?** The old site showed "28 Happy's Ln, Priest River, ID", so the new site still does (`showStreet: true` in `site.json`). Set it to `false` to show only "Priest River, ID". The street address is left out of the schema until confirmed.
- [ ] **Business hours** for the schema `openingHours` (left out for now).
- [ ] **Google Business Profile URL and Facebook page** for schema `sameAs` (left out for now). Who has the logins?
- [ ] **Years in business, Idaho contractor registration number, insurance, warranty.** None of these are on the site.

## Services
- [ ] What else he builds: garages, ag barns, horse barns, RV covers, barndominiums or shop houses? (Decides whether `/barndominiums/` gets built in Phase 2.)
- [ ] Welding: shop-only or on-site and mobile repair too? Does he take outside fabrication jobs?
- [ ] How far he travels. Are Coeur d'Alene, Post Falls and Hayden worth the drive?
- [ ] Rough price ranges he's comfortable publishing (for the cost guide).

## Portfolio
For each photo, confirm the **town, size and options** so captions and alt text can say so (for example "30x40 shop with 12x40 lean-to, Sagle"). Current captions only describe what's in the photo.

| Photo file | Current caption | Town | Size | Options / notes |
| --- | --- | --- | --- | --- |
| shop-cedar-lean-to | Cedar-tone shop with lean-to | | | |
| shop-white-lean-to | White shop with lean-to | | | |
| shop-charcoal | Charcoal steel shop | | | |
| shop-winter-build | Winter shop build | | | |
| shop-red-open-bay | Red open-bay barn | | | |
| shop-double-bay | Double-bay shop | | | |
| shop-tan-framing | Tan shop, framing stage | | | |
| pole-barn-framing | Open pole barn framing | | | |
| shop-container-cover | Container cover roof | | | |
| weld-table-x-base | Steel X-base table | | | |
| weld-fixture-table | Welding fixture table | | | |
| weld-steel-fab | Tube steel fabrication | | | |
| porch-railing | Porch railing install (filed under Welding as a guess) | | | |

## Reviews and proof
- [ ] Which past customers can he ask for Google reviews and project photos?

## Site copy written without Josh's input (please review)
- Home: the three service descriptions, the "From quote to keys" process text.
- Portfolio captions (see table above).

## Setup tasks (you, not Claude)
- [ ] **Quote form test.** The form posts to FormSubmit at josh@jdsstructures.net. The first real submission sends Josh an activation email; he clicks it once. Then send a test and confirm it arrives.
- [ ] **Analytics.** Pick Plausible or GA4 and paste the snippet into `src/_includes/partials/analytics.njk`. The quote, phone and email events are already wired.
- [ ] **Deploy secrets.** Add `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` in GitHub repo Settings → Secrets and variables → Actions (from Namecheap cPanel → FTP Accounts). Optional variable `FTP_SERVER_DIR` if the site doesn't live in `public_html/`.
