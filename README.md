# 💍 Maha & Omar - Wedding Invitation

A beautiful, animated wedding invitation website built with React, Tailwind CSS, and Framer Motion.

## ✨ Features

- 🎨 Beautiful romantic design with rose color palette
- ⏰ Live countdown timer to the wedding day (January 14, 2027)
- 💕 Animated floating hearts background
- 🎵 Wedding event details (date, time, location)
- 📍 Location section with embedded Google Map and directions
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
const WEDDING_DATE = new Date('2027-01-14T16:00:00');
```

### 2. Names
Search and replace in `src/App.tsx`:
- Replace "Maha" with the first person's name
- Replace "Omar" with the second person's name

### 3. Venue & Location
Update the venue details in the Hero section and Event Details section:
```typescript
<span>The Grand Garden Estate, Napa Valley</span>
```

### 4. Google Maps Link
Update the `googleMapsUrl` in the `LocationSection` component:
```typescript
const googleMapsUrl = 'https://maps.google.com/?q=YOUR_LATITUDE,YOUR_LONGITUDE';
```

Also update the embedded map iframe `src` with your actual location embed URL from Google Maps.

### 5. Colors
The design uses a rose/pink color scheme. To change colors, modify the Tailwind classes throughout the app. Key color classes used:
- `rose-50` to `rose-900` - Main color palette
- Background gradient: `from-rose-50 via-white to-rose-50`

### 6. GitHub Pages Base URL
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
3. **Wedding Event** - Ceremony & reception details (date, time, location)
4. **Location** - Embedded Google Map with directions and venue info
5. **Footer** - Contact info and wedding hashtag

## 💡 Tips

- Add your own photos by placing them in `public/images/` and referencing them in the components
- Get your Google Maps embed URL by going to Google Maps → Share → Embed a map
- Consider adding a gift registry link in the footer

## 📄 License

Free to use for your wedding! Made with ♥
