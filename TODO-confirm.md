# Facts to confirm with Josh

Nothing on this list is published as fact. Each item says where it shows up once confirmed.

## Business details
- [ ] **Primary domain: jdsstructures.us or jdsstructures.net?** Does he own both? The site currently uses `.us` (`src/_data/site.json` → `url`). Once settled, turn on the domain redirect in `src/.htaccess` (section 2) and use the same domain on Google Business Profile and every listing.
- [ ] **Email domain.** josh@jdsstructures.net stays only if that is where his mail actually works.
- [ ] **Is Josh moving from Priest River? Where to, and when?** The site no longer markets him as "based in Priest River"; it leads with Bonner and Kootenai counties instead. The business address still shows in the footer, the contact card and the Google business data, all from `src/_data/site.json` (`locality`, `street`, `postalCode`), so a move is a one-line change there. Also update Google Business Profile and every listing the same day.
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

## Placeholders on the live pages (Phase 2)
Each shows on the page as a yellow **[CONFIRM WITH JOSH: …]** marker, and `npm run build` lists them all.
Answer these, then replace the `{% confirm %}` tag in the page file with real copy.

**/pole-barns-post-frame-shops/** (`src/pole-barns-post-frame-shops.njk`)
- [ ] Which building types he builds: equipment shops, RV/boat storage, hobby shops, garages, ag buildings
- [ ] Typical time from signed quote to finished building; how far out the schedule is booked
- [ ] Does JDS pull permits, or the owner?
- [ ] Price ranges by size he's OK publishing (also feeds the Phase 4 cost guide)

**/lean-tos/** (`src/lean-tos.njk`)
- [ ] Adds lean-tos to existing buildings? Partly or fully enclosed lean-tos?
- [ ] Which style for tall RV clearance; typical and maximum lean-to widths
- [ ] Lean-tos on both sides or on the ends?
- [ ] Lean-to roofing matches the main building by default?

**/welding-fabrication/** (`src/welding-fabrication.njk`)
- [ ] On-site / mobile welding? How far?
- [ ] Standalone fabrication jobs (not tied to a building)?
- [ ] Repair work (equipment, trailers, gates)?
- [ ] Materials: mild steel only, or aluminum and stainless?
- [ ] Finished pieces picked up, delivered or installed?

**All three service pages** (`src/_includes/partials/areas-band.njk`)
- [ ] Which towns he travels to; are Coeur d'Alene, Post Falls and Hayden worth it?

**Home page** (`src/index.njk`)
- [ ] The full list of fabrication work he does, for the Welding & fabrication card. "Repairs" was removed until confirmed.

**/service-areas/** (`src/service-areas.njk`, towns in `src/_data/areas.json`)
- [ ] Which towns he travels to. The hub lists the plan's first-wave towns: Priest River, Sandpoint, Sagle, Blanchard (Bonner) and Spirit Lake, Rathdrum (Kootenai)
- [ ] Coeur d'Alene, Post Falls, Hayden, Clark Fork: build there or not? Any minimum size for longer drives?
- [ ] Who pulls the permit, JDS or the owner?

**Town pages (Phase 3, not built):** each one needs at least one confirmed project in or near that town (fill in the portfolio table above). When one is ready, set its `page` in `src/_data/areas.json` and the hub, footer and areas band link to it automatically.

**Not built:** `/barndominiums/` waits on whether he builds barndominiums or shop houses.

## Reviews and proof
- [ ] Which past customers can he ask for Google reviews and project photos?

## Site copy written without Josh's input (please review)
- Home: the three service descriptions, the "From quote to keys" process text.
- Portfolio captions (see table above).

## Setup tasks (you, not Claude)
- [ ] **Quote form test.** The form posts to FormSubmit at josh@jdsstructures.net. The first real submission sends Josh an activation email; he clicks it once. Then send a test and confirm it arrives.
- [ ] **Analytics.** Pick Plausible or GA4 and paste the snippet into `src/_includes/partials/analytics.njk`. The quote, phone and email events are already wired.
- [ ] **Deploy secrets.** Add `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` in GitHub repo Settings → Secrets and variables → Actions (from Namecheap cPanel → FTP Accounts). Optional variable `FTP_SERVER_DIR` if the site doesn't live in `public_html/`.
