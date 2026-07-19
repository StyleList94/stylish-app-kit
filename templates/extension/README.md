# Stylish Extension

React based Chrome Extensions

## Featured

### Spec

- Typescript
- Vite (with `@stylelish/vite-plugin-ex-girl`)
- React
- Tailwind
- Oxlint
- Oxfmt

### Popup

Implemented with `React`, mounted from the root `index.html` (regular Vite HTML entry)

`src/popup/App.tsx`

### Content Script

Bundled as a single-file IIFE at `dist/scripts/content.js`

`src/scripts/content.ts`

### Service worker

Bundled as a single-file ESM at `dist/background.js`

`src/service-worker/background.ts`

### Manifest

`src/manifest.json` is the source of truth — entry fields point at TypeScript
source files, and `@stylelish/vite-plugin-ex-girl` rewrites them to the built
output paths (`ex` = ex(tension)). `version` is synced from `package.json`.
Static assets referenced by the manifest (icons) live in `public/`.

## Get Started

### Use template

```bash
pnpm create stylish-app -t extension
```

### Install Dependencies

```bash
# or yarn, pnpm
npm install
```

### First build

#### 1. execute build script

```bash
npm run build
```

bundled in the `dist` directory

#### 2. Load unpacked

Open [`chrome://extensions/`](chrome://extensions/) and turn on `Developer mode`

Upload the `project-root/dist` path by pressing the `Load unpacked` button

### Develop

Run the following script to automatically bundle content whenever it changes.

```bash
npm run dev
```

This runs `vite build --watch` — extensions can't use the Vite dev server, so
development is rebuild-based. After making changes, refresh the extension on
`chrome://extensions/` (or just reopen the popup for popup-only changes).
