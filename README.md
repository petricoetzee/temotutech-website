# temotutech.co.nz

Static website for Te Motu Technologies Ltd, hosted on Vercel.

- Plain HTML, CSS and JavaScript. No build step: Vercel serves the folder as is.
- Pages: `index.html`, `about.html`, `services.html`, `pricing.html`, `contact.html`, `404.html`.
- Styles in `assets/css/site.css`, behaviour in `assets/js/site.js`, images in `assets/img/`.
- `vercel.json` gives clean URLs (`/about` instead of `/about.html`) and redirects old WordPress paths.

## Contact form

The form posts to Web3Forms using the access key in `contact.html` (a public key, safe to publish).
The recipient address is set in the Web3Forms dashboard.

## Editing

Edit the HTML directly and push to `main`. Vercel deploys every push automatically.

## Cache busting

Every page links `site.css` and `site.js` with a `?v=` content hash so visitors always get the current files.
If you edit either file by hand, change the `?v=` value on all six pages (any new value works).
