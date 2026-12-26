# CareerSpring

A responsive website for a personal career coaching practice that helps students, fresh graduates and working professionals with career counselling, resume building, interview preparation and LinkedIn optimisation.

**Live site:** https://careerspring-sigma.vercel.app

Built from a Figma design with plain HTML, CSS and JavaScript. There is no framework, build step or dependency to install. Form submissions are saved to Google Sheets through Google Apps Script.

## Features

- Responsive layout for desktop, tablet and mobile, with a collapsible menu on smaller screens
- Scroll-reveal and staggered fade-up animations, hover effects and smooth scrolling
- Animated achievement counters
- Expandable FAQ accordion
- Free Career Assessment form (name, email, phone) with client-side validation
- Reduced-motion support for visitors who turn animations off
- Works when opened directly from disk (`file://`)

## Page sections

1. Hero
2. About the Coach
3. Services
4. Achievements
5. How It Works
6. Success Stories
7. Coaching Packages
8. Free Career Assessment
9. FAQs
10. Contact and Footer

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | The whole website: markup, styles, script and embedded images |
| `Code.gs` | Google Apps Script that writes form submissions to a Google Sheet |
| `.vercelignore` | Keeps non-website files out of the Vercel deployment |

## Run locally

```bash
git clone https://github.com/Smiruthi13/CareerSpring.git
```

Then open `index.html` in a browser. Fonts and icons load from Google Fonts, so they need an internet connection.

## Set up form submissions

To save submissions to your own spreadsheet:

1. Create a Google Sheet, then open **Extensions → Apps Script**.
2. Replace the editor contents with `Code.gs` and save.
3. Choose **Deploy → New deployment → Web app**.
4. Set **Execute as** to **Me** and **Who has access** to **Anyone**.
5. Copy the web app URL ending in `/exec`.
6. In `index.html`, set that URL as the value of `SCRIPT_URL`.

The script creates a `Responses` tab if it does not exist, with these columns:

| Timestamp | Name | Email | Phone |
| --- | --- | --- | --- |

### How submission works

The page sends a `GET` request with the three fields as query parameters:

```js
const url = SCRIPT_URL + "?" + new URLSearchParams({name, email, phone});
fetch(url, { method: "GET", mode: "no-cors" })
  .then(() => showSuccess())
  .catch(() => showError());
```

## Deployment

The repository is connected to Vercel. Every push to `main` deploys to production automatically.

## Known limitations

- In `no-cors` mode the page cannot read the script's reply. The success message means the request was sent, not that the row was saved.
- The form endpoint is public and has no spam protection.
- Because submissions use query parameters, form values are part of the request URL.
- The coaching packages are informational only. The site takes no payments.
