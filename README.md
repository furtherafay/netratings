# Netflix IMDb Ratings Extension

A Chrome Extension (Manifest V3) that displays IMDb ratings directly on Netflix movie and TV show pages.

## Features

- 🎬 Automatically detects movie/show titles and years on Netflix
- ⭐ Fetches and displays IMDb ratings inline
- 🔄 Handles Netflix SPA navigation seamlessly
- 🎨 Matches Netflix's native metadata styling
- 🚀 Lightweight and production-ready

## Setup: Install the Extension

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top-right corner)
3. Click "Load unpacked"
4. Select the folder containing this extension
5. The extension should now be active

## Usage

1. Navigate to any Netflix movie or TV show page
2. The extension will automatically:
   - Detect the title and year
   - Fetch the IMDb rating from OMDb
   - Display the rating after the year (e.g., "2020 ⭐ IMDb 8.5")

## Files

- **manifest.json** - Extension configuration (Manifest V3)
- **content.js** - Main logic with MutationObserver and API integration
- **styles.css** - Styling to match Netflix's design

## How It Works

1. **MutationObserver** watches for DOM changes on Netflix (handles SPA navigation)
2. **Extraction** reads title from `[data-uia="video-title"]` and year from `.videoMetadata--line .year`
3. **API Call** fetches rating from OMDb using title and year
4. **Injection** inserts rating element inline after the year div
5. **Cleanup** removes old ratings when navigating to different titles

## Troubleshooting

**API Limit Reached?**
- Free OMDb keys allow 1,000 requests per day

## License

MIT - Feel free to modify and use as needed!
