# metro-lcd

[![pages-build-deployment](https://github.com/wheeljs/metro-lcd/actions/workflows/pages/pages-build-deployment/badge.svg?branch=gh-pages)](https://github.com/wheeljs/metro-lcd/actions/workflows/pages/pages-build-deployment)

[Edit in StackBlitz next generation editor ⚡️](https://stackblitz.com/~/github.com/wheeljs/metro-lcd)

## Project setup

```
pnpm install
```

### Before running the project

```
pnpm run manifest
```

### Compiles and hot-reloads for development

```
pnpm start
```

### Compiles and minifies for production
```
pnpm build
```

## Prerequisites

- Node.js `^22.22.3 || ^24.15.0 || ^26.0.0` (Angular 22 requirement; see `engines` in `package.json`)
- pnpm 8 (pinned via `packageManager`; `corepack` can provide it without a global install)
- No browser is required for unit tests: Vitest runs them in Node with jsdom

## Quick start

```bash
# fetch the monthly rail-transit data used by the dashboard
git submodule update --init --recursive

# install exactly the versions from pnpm-lock.yaml
corepack pnpm install --frozen-lockfile

# generate src/assets/dashboard-manifest.json from the submodule data
corepack pnpm run manifest

# start the dev server (http://localhost:4200)
corepack pnpm start
```

If pnpm is not on your PATH, use `corepack pnpm <script>` everywhere, or enable the shims once with `corepack enable`.

## Scripts

| Command | Purpose |
| --- | --- |
| `pnpm start` | Development server with hot reload |
| `pnpm run manifest` | Regenerate the dashboard data manifest |
| `pnpm run prebuild` | Regenerate the manifest and the changelog template |
| `pnpm build` | Production build into `dist/lcd` |
| `pnpm test` | Vitest unit tests (one-shot CI form: `pnpm test -- --no-watch --no-progress`) |
| `pnpm run changelog` | Regenerate `CHANGELOG.md` from conventional commits |

`prebuild` rewrites `src/app/app/changelog.component.html` and `src/assets/dashboard-manifest.json`; both are generated from `CHANGELOG.md` and the data submodule respectively, so local diffs after a build are expected.

## Project structure

- `src/app/app` — shell component and changelog dialog
- `src/app/dashboard` — statistics dashboard, charts, views and Dexie storage
- `src/app/lcd` — station LCD display, line/station/player components
- `src/app/network-gallery` — SVG network map viewer
- `src/app/shared` — shared Angular module and ECharts setup
- `src/environments` — environment-specific settings (dev/prod file replacement is configured in `angular.json`)
- `src/assets` — images, audio, SVGs and the `dashboard-data` submodule
- `scripts` — manifest and changelog generators
- `.github/workflows` — deploy/sync automation (GitHub Pages deployment uses submodule checkout and pnpm 8)

The dashboard data lives in a separate repository referenced by `.gitmodules`. The URL uses HTTPS so a fresh clone works without SSH keys; the pinned commit is recorded in the superproject.
