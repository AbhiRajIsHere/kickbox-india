# KickBox India — Deployment Guide

## Prerequisites

Make sure you have these installed on your machine:

- **Node.js** (v18 or later) → https://nodejs.org
- **Git** → https://git-scm.com
- A **GitHub** account → https://github.com
- A **Vercel** account (free) → https://vercel.com

---

## Option A: Deploy on Vercel (Recommended — Free & Fastest)

### Step 1: Extract & Install

```bash
# Unzip the project
unzip kickbox-india.zip
cd kickbox-india

# Install dependencies
npm install
```

### Step 2: Test Locally

```bash
npm run dev
```
Open **http://localhost:5173** in your browser. Make sure everything looks good.

### Step 3: Push to GitHub

```bash
# Initialize git repo
git init
git add .
git commit -m "Initial commit - KickBox India website"

# Create a new repo on GitHub (go to github.com/new)
# Then connect and push:
git remote add origin https://github.com/YOUR_USERNAME/kickbox-india.git
git branch -M main
git push -u origin main
```

### Step 4: Deploy on Vercel

1. Go to **https://vercel.com** and sign in with GitHub
2. Click **"Add New Project"**
3. Select your **kickbox-india** repository
4. Vercel auto-detects Vite — leave all settings as default
5. Click **"Deploy"**
6. Wait 30-60 seconds — done!

Your site is now live at: **https://kickbox-india.vercel.app** (or similar)

### Step 5: Connect Custom Domain (Optional)

1. In Vercel dashboard → your project → **Settings → Domains**
2. Add your domain (e.g., `kickboxindia.com`)
3. Vercel will show DNS records to add
4. Go to your domain registrar (GoDaddy, Namecheap, etc.)
5. Add the DNS records Vercel provides
6. SSL certificate is automatic — HTTPS works instantly

---

## Option B: Deploy on Netlify (Free Alternative)

### Step 1: Build the Project

```bash
cd kickbox-india
npm install
npm run build
```

This creates a `dist/` folder with your production files.

### Step 2: Deploy

1. Go to **https://app.netlify.com**
2. Drag and drop the **dist/** folder onto the page
3. Done — site is live instantly!

**OR** connect via GitHub (same flow as Vercel):
1. Click **"Add new site" → "Import an existing project"**
2. Connect GitHub → select repo
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click **Deploy**

---

## Option C: Deploy on GitHub Pages (100% Free)

### Step 1: Install gh-pages

```bash
cd kickbox-india
npm install
npm install --save-dev gh-pages
```

### Step 2: Update package.json

Add these lines to your package.json:

```json
{
  "homepage": "https://YOUR_USERNAME.github.io/kickbox-india",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### Step 3: Update vite.config.js

```js
export default defineConfig({
  plugins: [react()],
  base: '/kickbox-india/',
})
```

### Step 4: Deploy

```bash
npm run deploy
```

Your site will be live at: **https://YOUR_USERNAME.github.io/kickbox-india**

---

## Quick Reference

| Platform     | Cost  | Custom Domain | SSL  | Deploy Time |
|-------------|-------|---------------|------|-------------|
| Vercel       | Free  | Yes (free)    | Auto | ~60 sec     |
| Netlify      | Free  | Yes (free)    | Auto | ~60 sec     |
| GitHub Pages | Free  | Yes (manual)  | Auto | ~2 min      |

---

## Making Changes After Deployment

If you deployed via GitHub (Vercel or Netlify):

```bash
# Edit your code
# Then push to GitHub
git add .
git commit -m "Updated homepage"
git push
```

Vercel/Netlify will **auto-deploy** within 30 seconds. No manual action needed.

---

## Troubleshooting

**"npm: command not found"**
→ Install Node.js from https://nodejs.org (LTS version)

**"git: command not found"**
→ Install Git from https://git-scm.com

**Blank page after deploy**
→ Check browser console for errors. Make sure `base` in vite.config.js matches your deploy URL path.

**Fonts not loading**
→ Google Fonts requires internet. Works on any hosted site automatically.

---

## Recommended Domain Names

- kickboxindia.com
- kickboxindia.in
- getkickbox.in
- mykickbox.in

Buy from: **Namecheap**, **GoDaddy**, or **Hostinger** (~₹500-800/year for .in)
