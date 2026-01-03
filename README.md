<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1bNVltq0r2IRl8olMBW3Nftp36jgvlBPi

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev`

> **Security note:** Passwords are now stored as SHA-256 hashes locally. On first run the app will migrate any plaintext test passwords to hashed format. The default admin account included for testing uses username `admin` and password `123` (it will be migrated on first start). For production, replace or remove default accounts and use a proper backend authentication flow.

---

## Packaging to Windows (.exe) — quick method with Nativefier ✅

This project includes convenience npm scripts to package the app as a Windows executable using Nativefier (wraps the built web app with Electron).

Two approaches:

- Quick (run app, point Nativefier to dev server):
  1. Start the dev server: `npm run dev`
  2. In another shell run: `npm run package:nativefier:serve`
  3. The output folder is `./dist/nativefier` containing the packaged app for Windows (x64).

- From a production build (recommended for distribution):
  1. Build the app: `npm run build`
  2. Package the `dist` folder: `npm run package:nativefier`
  3. Find the built app in `./dist/nativefier`.

Notes:
- The scripts use `npx nativefier` (no global install required). If you prefer to install globally: `npm install -g nativefier`.
- To include a custom application icon, place a Windows `.ico` file at `assets/icon.ico` (see `assets/ICON_PLACEHOLDER.txt`).
- Nativefier produces a bundled app (it uses Electron under the hood); for a small, production-quality native build consider Tauri or a full Electron builder workflow.

---

## CI build for Windows executable (GitHub Actions)

A workflow has been added at `.github/workflows/nativefier-windows.yml` that will build the production bundle and run Nativefier on a Windows runner to create a packaged app and upload it as an artifact (`uniship-nativefier-windows`).

How to trigger:
- Push to `main` or `master`, or go to the Actions tab and run the workflow manually (workflow_dispatch).
- After the run completes, go to the workflow run page and download the artifact named `uniship-nativefier-windows`.

Notes:
- The workflow uses Node 18 and installs `nativefier` globally on the runner.
- If you want the workflow to also produce 32-bit builds or additional architectures, let me know and I will expand it.

---


