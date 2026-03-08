# Fence Company Boulder — Website

A modern, responsive website for Fence Company Boulder built with React + Vite.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view in your browser.

## Build for Production

```bash
npm run build
```

The build output will be in the `dist/` folder.

## Deploy

### Vercel (Recommended — zero config)
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project → select this repo
3. Vercel auto-detects Vite — just click **Deploy**
4. Done! You'll get a live URL in ~60 seconds

### Netlify
1. Push this repo to GitHub
2. Go to [netlify.com](https://netlify.com) → Add new site → Import from Git
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click **Deploy**

### GitHub Pages
1. Install the plugin: `npm install --save-dev vite-plugin-gh-pages`
2. Add `base: '/<repo-name>/'` to `vite.config.js`
3. Run `npm run build`
4. Deploy the `dist/` folder to GitHub Pages

## Project Structure

```
├── public/
│   └── images/          # All fence service images (20 photos)
├── src/
│   ├── App.jsx          # Main application component
│   └── main.jsx         # React entry point
├── index.html           # HTML entry
├── package.json
├── vite.config.js
└── README.md
```

## Tech Stack

- **React 18** — UI framework
- **Vite 6** — Build tool & dev server
- **Google Fonts** — DM Serif Display + Source Sans 3
- **CSS-in-JS** — Inline styles for zero-config deployment

## Features

- Fully responsive (mobile, tablet, desktop)
- Scroll-triggered animations via Intersection Observer
- Transparent → frosted glass sticky navbar
- Interactive FAQ accordion
- Hover effects on service cards
- Optimized image loading with `loading="lazy"`
