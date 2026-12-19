# Vicky Singh Financial Services

This is a client presentation of a financial marketplace built with React, TypeScript, Vite, Framer Motion, GSAP and Lucide. It uses the supplied sky-blue design direction and generated product imagery. All 135 routes are available as static pages.

## Present the demo

Open **Vicky-Singh-Demo.html** in Chrome, Edge or Safari. All required assets are embedded. This file uses hash navigation so it can be opened directly from disk. No sign-in, server or network connection is required. To try the sample account, choose **Log in** and then **Continue as Aarav**.

1. Select **Explore Products** and open **Credit cards**.
2. Choose **Cashback**, sort by **Highest cashback**, select two cards and open **Compare now**.
3. Turn on **Differences only**. Save the comparison and review it from the demo dashboard.
4. Try a ₹1 crore home loan for 20 years. Adjust the down payment in the EMI calculator.
5. Open **Insurance** and **Health insurance**. Use a sample family profile to preview the coverage filters.
6. Open any offer, preview an application or enquiry, and check the new entry under **Enquiries**.

## Run from source

Use Node.js 22.13 or later and npm. Node.js 24 is recommended. From the extracted project directory, run the following commands.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Run the automated checks, generate the static site and inspect the production build with the following commands.

```sh
npm test
npm run build
npm run preview
```

The static site is in **dist/**. Serve it at the root of a static host that resolves directory index files. Run **npm run offline** to regenerate the standalone presentation. The static website uses direct paths and the standalone copy uses hash paths.

## Editing guide

- **src/data.ts** contains the product examples, route manifest, issuer labels, guides and frequently asked questions.
- **src/formulas.ts** and **src/tools.tsx** contain the calculator inputs, assumptions and outputs. Loan payments use the unrounded monthly rate. The final values are rounded to the nearest rupee.
- **src/hero.tsx** and **src/hero.css** compose the phone interface over a transparent studio image.
- **src/home.tsx**, **src/market.tsx** and **src/account.tsx** contain home, catalogue, comparison, support and account views.
- **src/main.tsx** handles navigation and temporary session state. **src/ui.tsx** contains shared elements.
- **public/** contains the generated image assets and a provisional brand mark. **qa.html** is a development-only layout checker. Run the dev server and open **/qa.html?audit=1** to review all routes at ten viewport widths.

## Scope

This demonstration uses 57 sample products and 13 illustrative tools. All rates, terms, premiums, credit scores, customer stories and profiles are fictional. Issuer names are browsing examples supplied in the brief. They imply no affiliation. Confirm the issuer labels, including AIS and Capital / CAP, and replace all mock offers and provisional branding before production use.

The forms demonstrate the journey with sample inputs. No bank, insurer, CRM, email provider, payment service, identification service or credit bureau is connected. Contact fields are discarded after preview. Only the request type and service appear in the session. The sample selections and profile reset on reload or logout. Use invented details only.

