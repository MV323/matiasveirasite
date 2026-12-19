# Matías Veira — Personal Site (Astro + Tailwind + Netlify)

Trilingual (`EN` / `ES` / `DE`) FinTech Executive Dark portfolio and weekly writing platform.

## 1. Add Your Photos & CV
Drop your three files into `public/images/`:
- `public/images/matias-veira.jpg` (Headshot)
- `public/images/speaking.jpg` (Speaking photo)
- `public/images/Matias-Veira-CV.pdf` (Downloadable CV)

## 2. Run Locally
```bash
npm install
npm run dev
```
Open `http://localhost:4321/en/` in your browser.

## 3. Deploy to Your Existing Netlify Site via a New Branch
```bash
git checkout -b redesign-v2
# Copy these files into your repo
git add .
git commit -m "Launch v2 Astro trilingual site"
git push -u origin redesign-v2
```
In Netlify, verify **Build command** is `npm run build` and **Publish directory** is `dist`. Preview the branch deploy URL, then merge `redesign-v2` into `main`.

## 4. Publishing a New Weekly Post
Add a new `.md` file to `src/content/blog/en/` (and optionally `es/` and `de/` with the same filename):

```markdown
---
title: "Your Post Title"
description: "1-2 sentence hook for the homepage card."
pubDate: 2026-12-06
tag: "AI in Finance"
readTime: "5 min read"
lang: "en"
---

Write your post in standard Markdown here.
```

Push to GitHub and Netlify automatically builds and publishes it.
