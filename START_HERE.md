# 🚀 START HERE - AWS Portal Favorites Extension

## What You've Got

A complete Chrome/Firefox extension that adds **star icons** to your AWS SSO portal, letting you favorite accounts so they appear at the top of your list!

## Quick Start (5 Minutes)

### Step 1: Install in Chrome

1. Open Chrome
2. Go to `chrome://extensions/`
3. Turn on **"Developer mode"** (top-right toggle)
4. Click **"Load unpacked"**
5. Select this folder: `aws-portal-extension`
6. ✅ Done!

### Step 2: Try It Out

1. Visit your AWS SSO portal: `https://<your-portal>.awsapps.com/start`
2. Look for **star icons** (⭐) next to each account
3. **Click a star** - it turns gold and the account jumps to the top!
4. **Refresh the page** - your favorite stays at the top

### Step 3: Enjoy!

Your favorites are automatically saved and will appear at the top every time you visit the portal.

## File Guide

```
📁 aws-portal-extension/
├── 📄 START_HERE.md          ← You are here!
├── 📄 INSTALL.md              ← Detailed installation guide
├── 📄 README.md               ← Full documentation
├── 📄 TESTING.md              ← How to test the extension
├── 📄 DEMO.html               ← Interactive demo (open in browser)
│
├── 🔧 manifest.json           ← Extension config
├── 💻 content.js              ← Main extension logic
├── 🎨 styles.css              ← Visual styling
│
└── 📁 icons/                  ← Extension icons (already generated!)
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

## What Does It Do?

### Before Extension:
```
TrustServicesRoots-Build
TrustServicesRoots-Nissan-V2HG-Development
TrustServicesRoots-Nissan-V2HG-Production
TrustServicesRoots-Nissan-V2HG-Staging
TrustServicesRoots-SFC-Development
TrustServicesRoots-SFC-Production
TrustServicesRoots-SFC-Staging
```

### After Extension (with favorites):
```
⭐ TrustServicesRoots-SFC-Production        ← Favorited!
⭐ TrustServicesRoots-Build                  ← Favorited!
☆ TrustServicesRoots-Nissan-V2HG-Development
☆ TrustServicesRoots-Nissan-V2HG-Production
☆ TrustServicesRoots-Nissan-V2HG-Staging
☆ TrustServicesRoots-SFC-Development
☆ TrustServicesRoots-SFC-Staging
```

## Features at a Glance

- ⭐ **Click stars** to favorite accounts
- 📌 **Auto-sort** favorites to the top
- 💾 **Auto-save** your favorites
- 🔄 **Sync** across devices (Chrome)
- 🎨 **Visual feedback** with gold stars
- ⚡ **Fast & lightweight**

## Need Help?

1. **Installation Issues**: Read [INSTALL.md](INSTALL.md)
2. **Full Documentation**: Read [README.md](README.md)
3. **Testing**: Read [TESTING.md](TESTING.md)
4. **See It in Action**: Open [DEMO.html](DEMO.html) in browser

## Troubleshooting

### "I don't see any stars"
- Make sure you're on `https://*.awsapps.com`
- Refresh the page (F5)
- Check the extension is enabled in `chrome://extensions/`

### "It won't install"
- Make sure Developer Mode is ON
- Select the `aws-portal-extension` folder (not a subfolder)

### "Favorites don't save"
- Check the Console (F12) for errors
- Make sure the extension has storage permission

## What's Next?

1. ✅ Install the extension (see above)
2. ✅ Try favoriting a few accounts
3. ✅ Refresh and verify they stay favorited
4. ✅ Customize if desired (see README.md)

## For Firefox Users

Firefox installation is similar but requires an extra step:
1. Go to `about:debugging#/runtime/this-firefox`
2. Click "Load Temporary Add-on..."
3. Select `manifest.json`
4. Note: Temporary installs are removed when Firefox closes

See [INSTALL.md](INSTALL.md) for permanent Firefox installation.

## Customization

Want to change colors or behavior? Edit these files:
- **Star colors**: Edit `content.js` (lines 52-67)
- **Highlight color**: Edit `styles.css` (lines 40-46)
- **Icon appearance**: Modify `create-icons.html` and regenerate

## Technical Details

If you're curious about how it works:
- **Technology**: Manifest V3 browser extension
- **Storage**: Uses `chrome.storage.sync` API
- **DOM Manipulation**: Injects stars and re-sorts accounts
- **Compatibility**: Chrome 88+, Firefox 109+

See [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) for full technical details.

## Sharing

Want to share with your team?
1. Zip the entire `aws-portal-extension` folder
2. Share the zip file
3. They follow the same installation steps above

## Feedback

If you find issues or have suggestions:
1. Check the Console (F12) for errors
2. Try the troubleshooting steps above
3. Document the issue and share with your team

---

**Ready to go?** Just follow the Quick Start above! 🎉

**Time required**: 5 minutes
**Difficulty**: Easy
**Prerequisites**: Chrome 88+ or Firefox 109+

---

💡 **Tip**: Open [DEMO.html](DEMO.html) in your browser to see an interactive demo before installing!
