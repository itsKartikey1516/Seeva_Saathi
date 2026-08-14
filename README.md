# Seva Saathi

> A multilingual, source-backed, offline-friendly health-awareness companion that turns disease information into safe next steps.

Seva Saathi is a focused public-health education experience for people who need clear, accessible, and safety-first guidance rather than a long list of search results. It supports disease discovery, prevention planning, structured symptom triage, medication-safety education, Hindi/English interaction, optional voice controls, local-only profile context, and a privacy-friendly impact dashboard.

## Why Seva Saathi

Google and general-purpose AI tools are strong at breadth. Seva Saathi is designed for a narrower workflow: explain a public-health topic in plain language, connect the answer to prevention actions, identify emergency warning signs, and show the user a safer next step. The project is especially suited to community health workers, parents, schools, NGOs, and awareness campaigns where accessibility, trust, and actionability matter.

## Core capabilities

| Capability | What it provides |
|---|---|
| Disease library | Searchable coverage for 56 disease and health-awareness entries with aliases and abbreviations. |
| Safe chat | Disease-specific symptoms, prevention, testing, medication-safety, and urgent-warning guidance. |
| Structured triage | A non-diagnostic symptom flow that escalates red-flag situations to emergency care. |
| Multilingual access | English/Hindi interface switching and Hindi query normalization for common health terms. |
| Voice controls | Browser speech recognition and speech synthesis with graceful unsupported-browser fallbacks. |
| Prevention Hub | Local prevention checklist with progress tracking and persistent completion state. |
| Source strip | Links to WHO, India’s Ministry of Health & Family Welfare, and CDC health-information pages. |
| Profile context | Optional local-only life-stage, conditions/medicines, and location context. |
| Impact dashboard | Privacy-friendly local metrics for demo usage, triage checks, and prevention progress. |
| Advisory Center | A responsible structure for verified public-health resources without fabricating live outbreak alerts. |
| PWA shell | Manifest, service worker, cache-first shell, offline status, and install affordance. |
| Guided demo mode | Three presentation-ready journeys: dengue prevention, persistent cough, and medicine safety. |

## Run locally

The project is static and requires no API key or backend. For the best local experience, serve the repository over HTTP so the service worker and install behavior can work:

```bash
python3 -m http.server 4173
```

Then open [http://localhost:4173/](http://localhost:4173/). The primary entry point is `index.html`. The `standalone.html` file is a single-file browser version for quick judging or sharing.

Opening `index.html` directly with a double-click also works for the core interface, but HTTP serving is recommended for PWA behavior and offline caching.

## Repository structure

```text
.
├── index.html              # Primary multi-file application entry point
├── app.js                  # UI state, disease index, chat, triage, i18n, voice, analytics
├── styles.css              # Responsive visual system and motion layer
├── manifest.webmanifest    # Installable PWA metadata
├── sw.js                   # Offline app-shell service worker
├── disease-index.json      # Normalized disease reference index
├── standalone.html         # Self-contained single-file build
└── docs/
    ├── DEMO-SCRIPT.md      # Suggested judging flow
    └── SAFETY-DEBUG.md     # Pre-repository debug and safety verification
```

## Safety and scope

Seva Saathi is an educational awareness tool, not a diagnostic or prescribing service. It does not replace a qualified clinician. The app uses explicit emergency escalation for red-flag symptoms, avoids personal dosing instructions, keeps optional profile and analytics data in browser storage, and points users toward official health-information sources.

Content should be reviewed by an appropriately qualified public-health or clinical reviewer before production deployment. The Advisory Center is intentionally not presented as a live outbreak feed until a verified data source, update owner, and maintenance process are available.

## Deployment

Because the project is static, it can be deployed to GitHub Pages, Netlify, Vercel, Cloudflare Pages, or any static host. For GitHub Pages, publish the repository root as the site source and retain `manifest.webmanifest` and `sw.js` at the root so the PWA paths resolve correctly. For production, replace the Tailwind CDN script with a build-time Tailwind pipeline; the current CDN warning is acceptable for a prototype but not ideal for a production deployment.

## Suggested judging demo

1. Start the guided **Dengue prevention** journey.
2. Switch to Hindi and ask how to prevent dengue.
3. Open the Prevention Hub and complete one action.
4. Run the symptom checker with chest pain and breathing difficulty to show safe escalation.
5. Ask a broad medication question to demonstrate the non-prescriptive boundary.
6. Open the Impact Dashboard and Advisory Center to show local metrics and source-backed public-health pathways.

## Verification

The final pre-repository pass confirmed both launch paths, disease routing, Hindi input, medication boundaries, emergency chat escalation, structured triage escalation, prevention persistence, profile saving, voice fallback behavior, valid JavaScript/PWA files, and no uncaught browser-console errors. See [`docs/SAFETY-DEBUG.md`](docs/SAFETY-DEBUG.md) for details.

## References

[1]: https://www.who.int/health-topics "World Health Organization health topics"
[2]: https://www.mohfw.gov.in/ "India Ministry of Health & Family Welfare"
[3]: https://www.cdc.gov/ "Centers for Disease Control and Prevention"
[4]: https://pages.github.com/ "GitHub Pages"
