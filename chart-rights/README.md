# Chart Rights

**Spotify Charts × Music Ownership Intelligence**

Track weekly streaming charts and see who actually owns the music — masters, publishing, and distribution deals for top artists.

![Chart Rights Preview](https://img.shields.io/badge/React-18-blue) ![Vite](https://img.shields.io/badge/Vite-5-purple) ![License](https://img.shields.io/badge/License-MIT-green)

## Features

- 📊 **Weekly Charts** — Top 10 streaming artists with week-over-week changes
- 🏷️ **Label Breakdown** — See which major label (UMG, Sony, WMG) owns each artist
- 🔐 **Ownership Details** — Masters, publishing, and distribution for each artist
- 🎯 **Who to Talk To** — Recommendations for artists with favorable ownership structures
- 📈 **Opportunity Scoring** — Ranked by ownership flexibility, growth, and accessibility

## Getting Started

### Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

### Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" → Import your repo
4. Click "Deploy"

That's it! Your site will be live at `your-project.vercel.app`

## Project Structure

```
chart-rights/
├── src/
│   ├── App.jsx        # Main application component
│   ├── main.jsx       # React entry point
│   └── index.css      # Global styles
├── public/
│   └── favicon.svg    # Site icon
├── index.html         # HTML template
├── package.json       # Dependencies
└── vite.config.js     # Vite configuration
```

## Customization

### Adding Artists

Edit the `mockWeeklyData` object in `src/App.jsx` to add or modify artists:

```javascript
{
  rank: 1,
  name: "Artist Name",
  streams: 98500000,
  change: 0,  // position change from last week
  image: "🎤",  // emoji or image URL
  genre: "Pop",
  monthlyListeners: 82400000,
  ownership: {
    masters: "Label Name",
    mastersLabel: "Parent Company",
    publishing: "Publisher",
    publishingCompany: "Publishing Company",
    distribution: "Distributor",
    notes: "Deal analysis notes",
    dealType: "self-owned" | "independent" | "major-favorable" | "major"
  }
}
```

### Adding Recommendations

Edit the `recommendedArtists` array to add artists to the "Who to Talk To" tab.

## Future Enhancements

- [ ] Real Spotify API integration
- [ ] Automated ownership data scraping (ASCAP/BMI)
- [ ] User accounts to save favorites
- [ ] Email alerts for ownership changes
- [ ] Historical chart tracking

## Data Sources

- Chart data: Spotify Web API
- Ownership: ASCAP, BMI, SESAC databases, SEC filings, press releases

## License

MIT — feel free to use and modify!
