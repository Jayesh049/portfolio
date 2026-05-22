# Host your portfolio

The site is a Vite static build (`npm run build` → `dist/`).

## Fastest — Netlify Drop (about 2 minutes, no Git)

1. Run `npm run build`
2. Open [https://app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag the **`dist`** folder onto the page
4. Netlify gives you a live URL (e.g. `https://random-name.netlify.app`). You can rename it in Site settings.

`netlify.toml` and `public/_redirects` are already set for SPA routing.

---

## GitHub Pages (free, custom URL later)

1. Log in: `gh auth login`
2. From this folder:

   ```powershell
   git init
   git add .
   git commit -m "Portfolio ready for GitHub Pages"
   gh repo create jayesh-portfolio --public --source=. --push
   ```

3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**
4. The workflow `.github/workflows/deploy-pages.yml` runs on push and publishes `dist`.

Your site will be at:

`https://<your-username>.github.io/jayesh-portfolio/`

(Use your actual repo name in the URL.)

---

## Vercel

1. Sign in at [https://vercel.com](https://vercel.com)
2. **Add New Project** → import this repo (or use CLI after `vercel login`):

   ```powershell
   npm run build
   npx vercel --prod
   ```

`vercel.json` handles SPA rewrites.

---

## Local preview only

```powershell
npm run build
npm run preview
```

Opens at `http://localhost:4173` — not public on the internet.
