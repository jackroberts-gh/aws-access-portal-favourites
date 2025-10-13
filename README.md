# AWS Access Portal Favourites

A Chrome/Firefox browser extension that enhances the AWS SSO access portal by allowing you to favourite accounts. Favourited accounts appear at the top of the list with a gold star icon.

## Features

- ⭐ **Favorite Accounts**: Click the star icon next to any AWS account to mark it as a favorite
- 📌 **Auto-Sort**: Favorited accounts automatically appear at the top of the list
- 💾 **Persistent Storage**: Your favorites are saved and synced across devices (Chrome sync)
- 🎨 **Visual Feedback**: Favorited accounts have a subtle highlight and a filled gold star
- 🚀 **Lightweight**: Minimal performance impact, works seamlessly with the AWS portal

## Installation

### Chrome

1. **Download the Extension**
   - Clone or download this repository
   - Alternatively, download as ZIP and extract

2. **Generate Icons** (optional, but recommended)
   - Open `create-icons.html` in your browser
   - Right-click each generated icon and save as:
     - `icons/icon16.png`
     - `icons/icon48.png`
     - `icons/icon128.png`
   - See `icons/README.md` for alternative methods

3. **Load the Extension**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top-right corner)
   - Click "Load unpacked"
   - Select the `aws-portal-extension` folder
   - The extension should now be installed!

4. **Verify Installation**
   - Navigate to your AWS SSO portal (e.g., `https://yourcompany.awsapps.com/start`)
   - You should see star icons next to each account

### Firefox

1. **Download the Extension**
   - Clone or download this repository
   - Alternatively, download as ZIP and extract

2. **Generate Icons** (optional, but recommended)
   - Follow the same icon generation steps as Chrome above

3. **Load the Extension (Temporary)**
   - Open Firefox and navigate to `about:debugging#/runtime/this-firefox`
   - Click "Load Temporary Add-on..."
   - Navigate to the `aws-portal-extension` folder
   - Select the `manifest.json` file
   - The extension will be loaded (note: temporary installations are removed when Firefox closes)

4. **Permanent Installation**
   - For permanent installation, you'll need to:
     - Sign the extension through [Firefox Add-ons](https://addons.mozilla.org/developers/)
     - Or use [Firefox Developer Edition](https://www.mozilla.org/firefox/developer/) with `xpinstall.signatures.required` set to `false` in `about:config`

## Usage

1. **Navigate to your AWS SSO portal**
   - Go to your organization's AWS access portal URL
   - Example: `https://<your-portal>.awsapps.com/start`

2. **Favorite an Account**
   - Find the account you want to favorite
   - Click the star icon (⭐) on the right side of the account
   - The star will turn gold and the account will move to the top

3. **Unfavorite an Account**
   - Click the gold star icon again
   - The star will turn grey and the account will return to its original position

4. **Your favorites are automatically saved**
   - They'll persist across browser sessions
   - With Chrome sync enabled, favorites sync across your devices

## How It Works

The extension:
1. Injects a content script into the AWS SSO portal pages
2. Detects account elements in the DOM
3. Adds clickable star icons to each account
4. Stores favorites in browser storage (using `chrome.storage.sync`)
5. Automatically re-sorts the account list to show favorites first
6. Watches for dynamic content changes and updates accordingly

## Technical Details

### Files

- `manifest.json` - Extension configuration and permissions
- `content.js` - Main logic for star icons, favorites, and sorting
- `styles.css` - Styling for star icons and visual enhancements
- `icons/` - Extension icons (16x16, 48x48, 128x128)

### Permissions

- `storage` - To save favorite accounts
- `host_permissions` - Access to `*.awsapps.com` domains

### Browser Compatibility

- ✅ Chrome (Manifest V3)
- ✅ Firefox (with `browser_specific_settings` for compatibility)
- ✅ Edge (Chromium-based, same as Chrome)
- ⚠️ Safari - Not tested (would require conversion to Safari extension format)

## Customization

### Change Star Color

Edit `content.js` and modify the color values in the `createStarIcon` function:

```javascript
// For favorited stars
starPath.setAttribute('fill', '#FFB000');  // Change this color
starPath.setAttribute('stroke', '#FFB000'); // And this one

// For unfavorited stars
starPath.setAttribute('stroke', '#545B64'); // Change this color
```

### Change Highlight Color

Edit `styles.css` and modify the background color:

```css
[data-testid="account-list-cell"]:has(.aws-portal-favorite-star[aria-label="Remove from favorites"]) {
  background-color: rgba(255, 176, 0, 0.03); /* Change this */
}
```

## Troubleshooting

### Stars don't appear
- Check that you're on the correct AWS SSO portal URL (`*.awsapps.com`)
- Open browser DevTools (F12) and check the Console for errors
- Try refreshing the page
- Verify the extension is enabled in `chrome://extensions/`

### Favorites don't persist
- Check that Chrome Sync is enabled (if using Chrome)
- Verify the extension has `storage` permission
- Check browser DevTools > Application > Storage > Extension Storage

### Extension not loading
- Make sure you're in Developer Mode (`chrome://extensions/`)
- Check for errors in the extension's detail page
- Try removing and re-adding the extension

### Sorting doesn't work
- The extension uses `data-testid="account-list"` to find accounts
- If AWS changes their HTML structure, the selectors may need updating
- Open an issue on GitHub if you encounter this

## Privacy

This extension:
- ✅ Only runs on AWS SSO portal pages (`*.awsapps.com`)
- ✅ Does NOT collect any personal data
- ✅ Does NOT send data to external servers
- ✅ Stores favorites locally in your browser
- ✅ Does NOT access your AWS credentials or account information

## Contributing

Contributions welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## License

MIT License - feel free to use and modify as needed.

## Support

If you encounter issues:
1. Check the Troubleshooting section above
2. Open browser DevTools (F12) and check for JavaScript errors
3. Verify you're using a compatible browser version
4. Create an issue with:
   - Browser name and version
   - Error messages (if any)
   - Steps to reproduce

## Changelog

### Version 1.0.1
- **Bug Fix**: Fixed critical issue causing page freeze when clicking star icons
- Improved: Better MutationObserver handling to prevent infinite loops
- Enhanced: More robust sorting with re-entrance protection

### Version 1.0.0
- Initial release
- Star icons for favoriting accounts
- Auto-sort favorited accounts to top
- Chrome and Firefox support
- Persistent storage with sync

---

**Note**: This extension is not affiliated with or endorsed by Amazon Web Services (AWS).
