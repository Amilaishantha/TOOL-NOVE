# ToolNova – Phase 1

A responsive React + Vite starter for an international free-tools and AI-tools directory.

## Included in Phase 1
- Responsive homepage, navigation and footer
- Searchable AI directory with official provider links
- Free tools: image compressor, PDF merger, PDF splitter, word counter, age calculator and percentage calculator
- Starter guides section
- SEO metadata, favicon and Cloudflare Pages SPA redirect
- Browser-local processing for the image and PDF utilities

## Requirements
- Windows 10
- Node.js LTS (18 or newer; Node 20 LTS recommended)
- VS Code
- Chrome or Edge

## Run on Windows 10
1. Install Node.js LTS from https://nodejs.org/
2. Install VS Code from https://code.visualstudio.com/
3. Extract the ToolNova_Phase1.zip folder.
4. Open the extracted `ToolNova_Phase1` folder in VS Code.
5. In VS Code, choose Terminal → New Terminal.
6. Run:

```powershell
node -v
npm -v
npm install
npm run dev
```

7. Open the local address printed by Vite, usually http://localhost:5173

To create a production build:

```powershell
npm run build
```

The production website files are generated in the `dist` folder.

## Deploy to Cloudflare Pages
1. Create a GitHub repository and upload the project source.
2. In Cloudflare, open Workers & Pages → Create → Pages → Connect to Git.
3. Select the ToolNova repository.
4. Framework preset: Vite.
5. Build command: `npm run build`
6. Build output directory: `dist`
7. Deploy.

The included `public/_redirects` file supports client-side routes if routes are added later.

## Before launch
- Replace `https://YOUR-DOMAIN.com/` in `index.html` with the real canonical homepage URL.
- Replace `hello@YOUR-DOMAIN.com` in `src/App.jsx` with a working contact email.
- Add real Privacy Policy, Terms, Disclaimer, About and Contact pages.
- Review every AI directory listing, its current pricing and terms before publishing.
- Expand the starter guides into original, detailed articles.
- Test every tool on desktop and mobile, including large and unusual files.
- Configure Google Search Console and submit the sitemap once created.
- Apply for AdSense only after the site has substantial original value and all policy pages are ready.

## Important notes
- The PDF merger and splitter use `pdf-lib` in the browser. Password-protected or damaged PDFs may fail.
- Image compression converts the selected image to JPEG. Transparent areas become white.
- This is a Phase 1 frontend MVP. Supabase authentication, database-backed content management, admin dashboard, sitemap automation and AdSense integration are planned for a later phase.
- Do not click your own ads or encourage users to click ads. Ad placement must comply with Google publisher policies.
