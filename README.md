# JDS Structures website

Plain HTML/CSS/JS rebuild of https://jdsstructures.us (post frame shops, pole barns and welding, Priest River, ID).

## Pages
- `index.html`: home
- `portfolio.html`: filterable project gallery with lightbox
- `contact.html`: contact details + full quote request form (replaces the old image quote sheet)
- `thanks.html`: shown after the form is submitted
- `quote-sheet.html`: redirects old links to `contact.html#quote`

## Assets
- `css/style.css`, `js/main.js`
- `assets/img/projects/`: project photos pulled from the old site, resized to 1600px JPGs
- `assets/img/quote-sheet.png`: printable quote sheet, linked from the contact page
- `_mirror/`: raw HTML snapshot of the old site (reference only)

## Quote form
The form posts to [FormSubmit](https://formsubmit.co) at josh@jdsstructures.net. The first submission
sends an activation email to that address; click the link once and later submissions arrive normally.

## Preview locally
```bash
python3 -m http.server
```
then open http://localhost:8000
