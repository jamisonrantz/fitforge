# FitForge

AI-powered fitness tracking app prototype.

## Local Development

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`

## Deploy to Vercel (Recommended)

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com), sign in with GitHub
3. Click "New Project" → import your repo
4. Vercel auto-detects Vite — just click "Deploy"
5. You'll get a live URL like `fitforge-xxx.vercel.app`

**Or use the Vercel CLI:**

```bash
npm i -g vercel
vercel
```

## Deploy to Netlify

```bash
npm run build
```

Then drag the `dist/` folder to [app.netlify.com/drop](https://app.netlify.com/drop)

## Deploy to GitHub Pages

```bash
# In vite.config.js, add: base: '/your-repo-name/'
npm run build
# Push the dist/ folder to the gh-pages branch
```

## Project Structure

```
fitforge/
├── index.html          ← Entry point (fonts, meta tags)
├── package.json        ← Dependencies
├── vite.config.js      ← Build config
└── src/
    ├── main.jsx        ← React mount
    └── App.jsx         ← Full app (login, questionnaire, dashboard)
```
