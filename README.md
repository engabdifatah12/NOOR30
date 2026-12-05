# NOOR30

NOOR30 is a 30-day Islamic worship tracking web application and Android PWA. It runs entirely in the browser using LocalStorage, HTML, CSS and Vanilla JavaScript.

## Run locally

Use a local static server because password hashing and PWA features require HTTPS or localhost:

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173`.

## Android PWA installation

1. Deploy the project over HTTPS.
2. Open it in Android Chrome.
3. Tap the browser menu.
4. Choose **Install app** or **Add to Home screen**.
5. Confirm the NOOR30 installation.

The app remains usable offline after the first successful load. Authentication and data stay on the device.

## Local data and privacy

- Passwords are derived with PBKDF2 and unique random salts.
- Worship records and settings are stored in browser LocalStorage.
- This is local account protection, not server-grade security.
- Anyone with direct access to the browser profile may inspect or modify LocalStorage.
- Backups are JSON files and should be kept securely.

## Notifications

Browser notifications require permission and only support reliable delivery while the app is open or supported by the browser in the background. Closed-app delivery is not guaranteed without an external push service, which is intentionally excluded by the project specification.

## Project structure

- `index.html` — application shell
- `assets/css/` — design system, responsive layout and themes
- `assets/js/` — storage, authentication and application modules
- `data/translations.js` — English and Somali translations
- `manifest.json` / `sw.js` — PWA installation and offline cache
- `assets/images/` — brand and PWA icons
- `SPEC.md`, `DESIGN.md`, `agents.md` — source documentation
