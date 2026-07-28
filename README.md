# ContractMFG.org — Redesign

Complete static-site redesign of the Contract Manufacturing Alliance website.

## What's here

```
site/            The redesigned site — 9 pages, deploy-ready
  index.html     Homepage
  about.html     Our story, founding orgs, heritage timeline
  the-alliance.html  The Eight Arms directory (#arm-01…#arm-08)
  the-journey.html   Innovate · Create · Launch framework
  programs.html      4 programs (RFQ, County Search, Incubation, PM)
  for-brands.html    Brand conversion page + Submit Your Brand form
  join-us.html       Partner recruitment + Express Interest form
  industries.html    Categories × retail channels
  contact.html       Contact hub + message form
  css/styles.css     Design system (single stylesheet)
  js/main.js         Nav, tabs, reveal, count-up (no dependencies)
shots/           Full-page QA screenshots (desktop 1440px + mobile 390px)
assets/          Original brand assets pulled from the live site
```

## Design system

- **Palette:** Ink Navy `#0B1D33` · Midnight `#132B47` · Brass `#B8934A` ·
  Gold `#D9B26A` · Paper `#F7F4EE` · Bone `#EDE8DD` · Verdigris `#3E7C6B`
- **Type:** Fraunces (display) · Inter (body) · IBM Plex Mono (stats/labels/dates)
  — loaded from Google Fonts
- **Nav:** 4 items + 2 persistent dual-audience CTAs; Ecosystem mega-menu holds
  the 8 external arm domains; full-screen mobile menu
- All external arm/channel links marked ↗ and open in new tabs

## Notes

- Forms use a JS-composed `mailto:info@contractmfg.org` (same behavior as the
  current site, but properly structured). Swap the small script at the bottom of
  for-brands/join-us/contact for a real backend (Formspree, Netlify Forms, etc.)
  when available.
- Facility photos hotlink to contractmfg.org — download them into an images/
  folder before final deployment.
- Deploy anywhere static: Netlify / Vercel / Cloudflare Pages / S3, or drop into
  any host's web root. No build step required.

## Local preview

    cd site && python3 -m http.server 8080

## QA performed

- HTML tag-balance validation on all 9 pages (python html.parser)
- Internal link check across all pages — no broken links
- Headless Chromium: 9 pages × 2 viewports — 0 console errors, 0 horizontal overflow
- Visual review of homepage, alliance, for-brands, and mobile rendering
