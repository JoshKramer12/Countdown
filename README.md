# Countdown GitHub Pages Project

This folder is ready to publish on GitHub Pages.

## What it does

- Lets a visitor set a countdown date/time.
- Stores the countdown target in `localStorage` so it keeps running while the page is closed.
- Recalculates from real current time on every load, so it stays up to date whenever the site is reopened.

## Files

- `index.html`
- `style.css`
- `script.js`

## Publish to GitHub Pages

1. Create a new GitHub repository.
2. Upload all files from this folder to the repo root.
3. In GitHub, open **Settings > Pages**.
4. Under **Build and deployment**, set:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` and `/(root)`
5. Save and wait for deployment.

Your site URL will appear in the Pages section after deployment.

## Note

`localStorage` is browser/device-specific. The countdown persists per visitor in the same browser.
