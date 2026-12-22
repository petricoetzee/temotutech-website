# temotutech.co.nz

Static website for Te Motu Technologies Ltd, hosted on Vercel.

- Plain HTML, CSS and JavaScript. No build step: Vercel serves the folder as is.
- Pages: `index.html`, `about.html`, `services.html`, `pricing.html`, `contact.html`, `404.html`.
- Styles in `assets/css/site.css`, behaviour in `assets/js/site.js`, images in `assets/img/`.
- `vercel.json` gives clean URLs (`/about` instead of `/about.html`) and redirects old WordPress paths.

## Contact form

The form posts to Web3Forms. Replace `YOUR_WEB3FORMS_KEY` in `contact.html` with the access key
from web3forms.com (created against support@temotutech.co.nz). Enquiries are emailed to that address.
Until then, submitting the form opens an email to support@temotutech.co.nz instead.

## Editing

Edit the HTML directly and push to `main`. Vercel deploys every push automatically.
