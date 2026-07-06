# Riley & Co Website — Maintenance Guide

This is a plain HTML/CSS/JS website. No build tools, no installs —
open the files, edit the text, save, done.

## Files

- `index.html` — all the page content (text, sections, structure)
- `styles.css` — all the colors, fonts, spacing, layout
- `script.js` — small interactive bits (mobile menu, scroll animation, form)
- `images/` — your logo and photos live here

## Common edits

**Change text (services, contact info, headings):**
Open `index.html` in any text editor, find the text, edit it, save.
Everything is in plain English inside the HTML tags.

**Add or swap a photo:**
1. Put your image file in the `images/` folder.
2. In `index.html`, find the gallery section (search for `id="work"`).
3. Replace a placeholder block like this:
   ```html
   <div class="img-placeholder"> ... </div>
   ```
   with:
   ```html
   <img src="images/your-photo.jpg" alt="Describe the photo">
   ```

**Change colors:**
Open `styles.css`, scroll to the top `:root { ... }` block. Every color
used on the site is a named variable there (e.g. `--navy`, `--green`,
`--safety-yellow`). Change the hex value once and it updates everywhere.

**Change phone/email/address:**
Search `index.html` for the phone number or email — it appears in the
"Get In Touch" section and the footer. Update both spots.

## The quote form

The "Request a Quote" form on the page doesn't send anywhere yet — it's
built and ready to connect to the quotation/backend system you're
building next. Two easy options when you're ready:
1. **Simple:** point the form at a service like Formspree so submissions
   land in email, no backend needed.
2. **Full system:** once your quotation backend is live, replace the
   placeholder code in `script.js` (look for the `quoteForm` section)
   with a request to your backend's API.

## Publishing the site

Any static web host works — Netlify, Vercel, GitHub Pages, or your own
hosting. Just upload the whole folder (`index.html`, `styles.css`,
`script.js`, and the `images` folder together, keeping the same names).
