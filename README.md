# 💍 Maha & Omar - Wedding Invitation

A beautiful, animated wedding invitation website built with React, Tailwind CSS, and Framer Motion — ready to deploy on **GitHub Pages**.

## ✨ Features

- 🎨 Beautiful romantic design with rose color palette
- ⏰ Live countdown timer to the wedding day (January 14, 2027)
- 💕 Animated floating hearts background
- 🎵 Wedding event details (date, time, location)
- 📍 Location section with embedded Google Map and directions
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎭 Smooth scroll animations with Framer Motion
- 🚀 Auto-deploys to GitHub Pages on every push

---

## 🌐 Deploy to GitHub Pages (Step-by-Step)

### Step 1: Create a GitHub Repository
1. Go to [github.com/new](https://github.com/new)
2. Name your repository (e.g., `wedding-invitation`)
3. Set it to **Public** (required for free GitHub Pages)
4. Do **NOT** initialize with README (we already have one)

### Step 2: Push Your Code
```bash
git init
git add .
git commit -m "Wedding invitation for Maha & Omar"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Go to your repo on GitHub
2. Click **Settings** → **Pages**
3. Under "Build and deployment" → **Source**, select **GitHub Actions**
4. The workflow will run automatically on every push to `main`

### Step 4: Visit Your Live Site
After the workflow completes (~1-2 minutes), your site will be live at:
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

---

## 📝 Customization

### Change Names
Edit `src/App.tsx` — search for "Maha" and "Omar" and replace with your names.

### Change Wedding Date
Edit the `WEDDING_DATE` constant in `src/App.tsx`:
```typescript
const WEDDING_DATE = new Date('2027-01-14T16:00:00');
```

### Change Venue / Location
Update the venue name and address in the `WeddingEventSection` and `LocationSection` components.

### Change Google Maps Location
1. Go to [Google Maps](https://maps.google.com)
2. Search for your venue
3. Click **Share** → **Embed a map** → Copy the iframe `src`
4. Replace the iframe `src` in the `LocationSection` component
5. Also update the `googleMapsUrl` variable with a direct link

### Change Colors
The design uses Tailwind's `rose` color palette. To change the theme, search and replace `rose` with another Tailwind color (e.g., `amber`, `emerald`, `violet`).

---

## 💻 Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🔨 Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

---

## 📂 Project Structure
```
├── .github/workflows/
│   └── deploy.yml          # Auto-deploys to GitHub Pages
├── src/
│   ├── App.tsx             # Main wedding invitation component
│   ├── index.css           # Custom styles + Tailwind
│   └── main.tsx            # Entry point
├── index.html              # HTML template
├── vite.config.js          # Vite config (base: './' for GitHub Pages)
├── package.json            # Dependencies
└── README.md               # This file
```

## 🎨 Sections

1. **Hero** — Names, date, and venue with elegant animations
2. **Countdown** — Live countdown timer to the big day
3. **Wedding Event** — Ceremony & reception details
4. **Location** — Embedded Google Map with directions
5. **Footer** — Contact info and wedding hashtag

## 💡 Tips

- Add photos by placing them in `public/images/` and referencing in components
- Get your Google Maps embed URL: Google Maps → Share → Embed a map
- The site is fully static — no backend needed
- Works perfectly on mobile devices

## 📄 License

Free to use for your wedding! Made with ♥
