# 💍 Wedding Invitation Website

A beautiful, animated wedding invitation website built with React, Tailwind CSS, and Framer Motion.

![Wedding Invitation](https://img.shields.io/badge/Wedding-Invitation-rose?style=for-the-badge)

## ✨ Features

- 🎨 Beautiful romantic design with rose color palette
- ⏰ Live countdown timer to the wedding day
- 💕 Animated floating hearts background
- 📖 Love story timeline section
- 📋 Event details (Ceremony, Reception, After Party)
- 👗 Dress code section
- 📝 RSVP form with confirmation
- 📱 Fully responsive design
- 🎭 Smooth scroll animations with Framer Motion
- 🚀 Easy deployment to GitHub Pages

## 🚀 Quick Start

### Local Development
```bash
npm install
npm run dev
```

### Build for Production
```bash
npm run build
```

## 📝 Customization

### 1. Wedding Date
Edit `src/App.tsx` and change the `WEDDING_DATE` constant:
```typescript
const WEDDING_DATE = new Date('2025-09-20T16:00:00');
```

### 2. Names
Search and replace in `src/App.tsx`:
- Replace "Sarah" with the first person's name
- Replace "James" with the second person's name

### 3. Venue & Location
Update the venue details in the Hero section and Event Details section:
```typescript
<span>The Grand Garden Estate, Napa Valley</span>
```

### 4. Love Story Timeline
Edit the `milestones` array in `OurStorySection` to tell your own story.

### 5. Event Details
Customize the events in `EventDetailsSection` with your ceremony, reception, and other events.

### 6. Colors
The design uses a rose/pink color scheme. To change colors, modify the Tailwind classes throughout the app. Key color classes used:
- `rose-50` to `rose-900` - Main color palette
- Background gradient: `from-rose-50 via-white to-rose-50`

### 7. GitHub Pages Base URL
If deploying to GitHub Pages, update `vite.config.js`:
```javascript
base: '/your-repo-name/',
```

## 🌐 Deploy to GitHub Pages

### Automatic Deployment (Recommended)
This project includes a GitHub Actions workflow that automatically deploys on push to `main`.

1. Push this code to a GitHub repository
2. Go to **Settings → Pages**
3. Under "Build and deployment", select **GitHub Actions** as the source
4. Push to `main` branch - it will auto-deploy!

### Manual Deployment
```bash
npm run build
# Upload the contents of the 'dist' folder to your hosting
```

## 📂 Project Structure
```
├── .github/workflows/
│   └── deploy.yml          # GitHub Pages deployment
├── src/
│   ├── App.tsx             # Main wedding invitation component
│   ├── index.css           # Custom styles + Tailwind
│   └── main.tsx            # Entry point
├── index.html              # HTML template
├── vite.config.js          # Vite configuration
└── package.json            # Dependencies
```

## 🎨 Sections Included

1. **Hero** - Names, date, and venue with elegant animations
2. **Countdown** - Live countdown timer to the big day
3. **Our Story** - Interactive timeline of your relationship
4. **Events** - Ceremony, Reception, and After Party details
5. **Dress Code** - Attire guidance for guests
6. **RSVP** - Interactive form for guest responses
7. **Footer** - Contact info and wedding hashtag

## 💡 Tips

- Add your own photos by placing them in `public/images/` and referencing them in the components
- For a real RSVP system, connect the form to a backend service (e.g., Google Forms, Formspree, or a custom API)
- Add a Google Maps embed in the venue section for directions
- Consider adding a gift registry link in the footer

## 📄 License

Free to use for your wedding! Made with ♥
