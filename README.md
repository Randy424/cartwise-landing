# CartWise Landing Page

Static waitlist landing page for CartWise, deployed via GitHub Pages (free tier).

## Local preview

```
open index.html
```

Or serve it: `python3 -m http.server 8000` then visit `http://localhost:8000`.

## Before going live

The email form posts to Formspree (`https://formspree.io/f/YOUR_FORM_ID` in
`index.html`, two occurrences). To collect real signups:

1. Create a free account at https://formspree.io
2. Create a new form, copy its endpoint
3. Replace `YOUR_FORM_ID` in both `<form action="...">` attributes in `index.html`

## Deployment

Pushed to the `main` branch of this repo, with GitHub Pages serving from
`main` / root. Live at the repo's Pages URL once enabled in Settings → Pages.
