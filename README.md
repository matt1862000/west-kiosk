# W.E.S.T. Web Kiosk

Touch-first web replacement for the Decisions Unit **Ward Electronic Service-User Terminal** (formerly a macro-enabled PowerPoint).

- No macros / no PowerPoint runtime
- Works offline from a local build
- Large touch targets, side navigation, idle return-to-home

## Develop

```bash
cd west-kiosk
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Host on GitHub Pages (no Mac left on)

Push to GitHub; Actions builds and publishes the site automatically.

1. Open the repo on GitHub → **Settings → Pages**
2. Under **Build and deployment**, set **Source** to **GitHub Actions**
3. After the first green `Deploy GitHub Pages` run, the site is at:
   `https://<your-github-user>.github.io/west-kiosk/`

**iPad kiosk:** open that URL → Share → Add to Home Screen → turn on Guided Access.

To publish updates: change content, commit, push to `main`. Wait for Actions to finish, then refresh the iPad.

> Free GitHub Pages sites are **public** on the internet. Fine for a general ward info board; do not put confidential patient data in the content.

## Build for a local ward PC

```bash
npm run build
```

Copy the entire `dist/` folder to the kiosk PC.

### Option A — local preview server

```bash
npx --yes serve dist -l 4173
```

Or from this project after build: `npm run serve`

### Option B — browser kiosk mode (Windows example)

```bat
"C:\Program Files\Google\Chrome\Application\chrome.exe" --kiosk --app=http://localhost:4173
```

### Behaviour

- **Idle reset:** returns to Home after 3 minutes without touch
- **Fullscreen:** first tap requests fullscreen (or use browser kiosk flags)
- **Content:** edit `src/content/*.ts` then rebuild

## Content notes

- Original media restored from the PPTM, including staff portraits. JPEG-XR (`.wdp`) assets were converted with `jxrlib`.
- Visual branding follows the original kiosk: lime green field background, black navigation, NHS / Improving Lives logos, and brand line graphic.
- Medication A–Z is searchable; detailed leaflets were not embedded in the deck — the UI directs people to ask staff for a printed copy.

## Source

Migrated from `WEST SLIDE 2019 Decisions Unit.pptm` (content version December 2025).
