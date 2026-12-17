# Rallon Geo Calculator

Static geometry calculator for the 2026 Orbea Rallon frame. Pick size, GravityLink (enduro 29, enduro mullet, DH), flip chip (geometry and progression), headset cup, chainstay length, shock stroke and fork, and compare against Orbea's stock enduro or DH bike.

Companion to [levo4-geo](https://github.com/kurtmgray/levo4-geo).

## How it works

A rigid-frame model built from Orbea's enduro chart. Each setting moves the rear axle (link, chip, wheel size, stays) or the front axle (fork A2C, offset, headset cup) relative to the frame, then the bike is set back down on both wheels. Validated against Orbea's enduro and DH charts and two configurator setups (via Bike Insights) in all four sizes: within 0.1° and 1.6 mm, except one front-center figure at 2.2 mm. Assumptions are listed on the page.

## Run

- Locally: `npm start`, then open http://localhost:3000 (or just open `index.html`).
- Heroku: `Procfile` + `package.json` are included; no dependencies.
- GitHub Pages also works as-is (serve the repo root).
