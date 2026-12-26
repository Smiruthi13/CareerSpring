<div align="center">

# CareerSpring

**A responsive website for a personal career coaching practice**

Career counselling, resume building, interview preparation and LinkedIn optimisation<br>for students, fresh graduates and working professionals.

![HTML5](https://img.shields.io/badge/HTML5-001426?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-001426?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-001426?logo=javascript&logoColor=white)
![Google Sheets](https://img.shields.io/badge/Google_Sheets-4b6452?logo=googlesheets&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-4b6452?logo=vercel&logoColor=white)

**[View the live site](https://careerspring-sigma.vercel.app)**

<a href="https://careerspring-sigma.vercel.app"><img src="docs/images/hero.png" alt="CareerSpring home page with headline, call-to-action buttons and coach portrait" width="900"></a>

</div>

## Overview

CareerSpring is a single-page site built from a Figma design with plain HTML, CSS and JavaScript. It has no framework, build step or dependencies to install. Visitors can request a free career assessment, and each request is saved to a Google Sheet through Google Apps Script.

**Contents:** [Features](#features) · [Screenshots](#screenshots) · [Run locally](#run-locally) · [Form setup](#form-setup) · [Deployment](#deployment) · [Limitations](#known-limitations)

## Features

- **Responsive:** layouts for desktop, tablet and mobile, with a collapsible menu on smaller screens
- **Animated:** scroll-reveal, staggered fade-ups, hover effects and counting statistics
- **Lead capture:** a three-field assessment form with validation, saved to Google Sheets
- **Accessible touches:** labelled fields, visible keyboard focus and reduced-motion support
- **Portable:** one HTML file with its images embedded, which also works when opened from disk

## Screenshots

### Services

<img src="docs/images/services.png" alt="Four service cards: career counselling, resume building, interview preparation and LinkedIn optimisation" width="900">

### Achievements

<img src="docs/images/achievements.png" alt="Track record section with four animated counters" width="900">

### How it works

<img src="docs/images/how-it-works.png" alt="Four steps: discover, assess, strategise and achieve" width="900">

### Success stories

<img src="docs/images/stories.png" alt="Three illustrative client stories" width="900">

### Coaching packages

<img src="docs/images/packages.png" alt="Starter, Professional and Career Transformation packages" width="900">

### Free career assessment

<img src="docs/images/assessment.png" alt="Assessment form with name, email and phone fields" width="900">

### Mobile

<img src="docs/images/mobile.png" alt="Hero, services and assessment sections on a phone-sized screen" width="900">

The page also includes About the Coach, FAQs, and Contact and Footer sections.

## Project structure

```text
CareerSpring/
├── index.html       Website: markup, styles, script and embedded images
├── Code.gs          Google Apps Script that saves form submissions
├── docs/images/     README screenshots
├── .vercelignore    Files kept out of the deployed site
└── README.md
```

## Run locally

```bash
git clone https://github.com/Smiruthi13/CareerSpring.git
```

Open `index.html` in a browser. Fonts and icons load from Google Fonts, so they need an internet connection.

> [!NOTE]
> The form sends to the web app URL set in `index.html`. Follow the steps below to use your own spreadsheet before testing it.

## Form setup

```mermaid
flowchart LR
    A[Visitor submits form] --> B[Validation in browser]
    B --> C[GET request]
    C --> D[Apps Script web app]
    D --> E[(Google Sheet: Responses tab)]
```

1. Create a Google Sheet, then open **Extensions → Apps Script**.
2. Replace the editor contents with [`Code.gs`](Code.gs) and save.
3. Choose **Deploy → New deployment → Web app**.
4. Set **Execute as** to **Me** and **Who has access** to **Anyone**.
5. Copy the web app URL ending in `/exec`.
6. In `index.html`, set that URL as the value of `SCRIPT_URL`.

The script creates the `Responses` tab if needed, with the columns `Timestamp`, `Name`, `Email` and `Phone`.

## Deployment

The repository is connected to Vercel, so every push to `main` deploys to production automatically.

## Known limitations

- The page submits in `no-cors` mode and cannot read the script's reply. Its success message means the request was sent, not that the row was saved.
- The form endpoint is public and has no spam protection.
- Form values travel as query parameters, so they are part of the request URL.
- Package buttons lead to the assessment form. The site takes no payments.
