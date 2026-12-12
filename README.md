# The Choco Studios Information Center

The public Information Center for The Choco Studios (TCS).

## Current identity

The Choco Studios is an independent, founder-led digital studio based in Indonesia. Its work includes websites, software, digital products, and selected open-source projects. The studio is founded, owned, and independently managed by Hasby Prasetya Saprudin.

The Choco Studios is an independent brand and studio, not a separately incorporated company or separate legal entity. Independent brands connected to the TCS ecosystem retain their own identity and scope.

## Public pages

- Official website: https://thechocostudios.bond/
- About TCS: https://thechocostudios.bond/about/the-choco-studios/
- Founder profile: https://thechocostudios.bond/about/hasby-prasetya-saprudin/
- Information Center: https://information.thechocostudios.bond/
- TCS Web Development: https://webdev.thechocostudios.bond/
- TCS Insight: https://insight.thechocostudios.bond/
- TCS Laundry: https://tcslaundry.thechocostudios.bond/

## Ecosystem

- Sheeblink: https://thechocostudios.bond/ecosystem/sheeblink/
- Vornika+-: https://thechocostudios.bond/ecosystem/vornika/
- Eji Design: https://ejidesign.thechocostudios.bond/

## Development

The site is a static HTML, CSS, and JavaScript application. Shared TCS typography, paper styling, navigation, language preference, and community widget are sourced from the current TCS Official project.

The language control uses the shared `tcs-language-v2` browser preference, so English/Indonesian selection stays consistent with the TCS Official site.

Use Node.js 22 or newer:

```sh
npm run validate
npm run build
```

## Deployment

The production site is hosted on Vercel and connected to this repository's `main` branch. Vercel builds the site with `npm run build` and publishes `dist/`.

Inactive Netlify configuration is not used.
