# Quick Installation Guide

## Step 1: Generate Icons (5 minutes)

### Option A: Using the HTML Generator (Easiest)
1. Open `create-icons.html` in any web browser
2. You'll see three generated icon images on the page
3. Right-click on each image and select "Save Image As..."
4. Save them in the `icons/` folder with these exact names:
   - First image → `icons/icon16.png`
   - Second image → `icons/icon48.png`
   - Third image → `icons/icon128.png`

### Option B: Skip Icons (For Testing Only)
The extension will work without custom icons, but Chrome will show a default puzzle piece icon. You can add icons later.

## Step 2: Install in Chrome (2 minutes)

1. **Open Extensions Page**
   - Open Chrome
   - Type `chrome://extensions/` in the address bar and press Enter
   - Or click the three dots menu → Extensions → Manage Extensions

2. **Enable Developer Mode**
   - Look for the "Developer mode" toggle in the top-right corner
   - Turn it ON (it should turn blue)

3. **Load the Extension**
   - Click the "Load unpacked" button
   - Navigate to and select the `aws-portal-extension` folder
   - Click "Select Folder"

4. **Verify Installation**
   - You should see "AWS Portal Favorites" in your extensions list
   - It should show as "Enabled"

## Step 3: Test It Out (1 minute)

1. **Navigate to Your AWS Portal**
   - Go to your organization's AWS SSO portal
   - Example: `https://yourcompany.awsapps.com/start`
   - Example: `https://<your-portal>.awsapps.com/start`

2. **Look for Stars**
   - You should see star icons (⭐) next to each AWS account
   - If you don't see them, try refreshing the page (F5)

3. **Favorite an Account**
   - Click any star icon
   - The star should turn gold
   - The account should jump to the top of the list

4. **Test Persistence**
   - Refresh the page (F5)
   - Your favorited account should still be at the top with a gold star

## Installation Complete! 🎉

You're all set! The extension will now:
- Show star icons next to all your AWS accounts
- Keep your favorited accounts at the top
- Save your favorites automatically
- Sync across devices (if Chrome sync is enabled)

## Firefox Installation

### For Temporary Testing
1. Open Firefox
2. Type `about:debugging#/runtime/this-firefox` in the address bar
3. Click "Load Temporary Add-on..."
4. Navigate to the `aws-portal-extension` folder
5. Select the `manifest.json` file
6. **Note**: This installation is temporary and will be removed when Firefox closes

### For Permanent Installation
Firefox requires extensions to be signed. Options:
- Sign through [Firefox Add-ons Developer Hub](https://addons.mozilla.org/developers/)
- Use [Firefox Developer Edition](https://www.mozilla.org/firefox/developer/)
- Disable signature requirement (not recommended):
  - Type `about:config` in address bar
  - Search for `xpinstall.signatures.required`
  - Set to `false`

## Troubleshooting

### "Stars don't appear"
- Make sure you're on the correct URL (`*.awsapps.com`)
- Try refreshing the page (F5)
- Open DevTools (F12) and check Console for errors

### "Extension won't load"
- Make sure Developer Mode is enabled
- Check that you selected the `aws-portal-extension` folder (not a parent or subfolder)
- Look for error messages in the extension details

### "Favorites don't save"
- Check that the extension has permission to access the AWS portal site
- Try clicking the star icon again
- Check DevTools > Application > Extension Storage

## Next Steps

- Read the full [README.md](README.md) for all features
- Check [TESTING.md](TESTING.md) for detailed testing instructions
- Customize colors by editing `content.js` and `styles.css`

## Need Help?

1. Check the [README.md](README.md) Troubleshooting section
2. Open DevTools (F12) and check the Console tab for errors
3. Verify the extension is enabled in `chrome://extensions/`

---

**Estimated Total Time**: 8 minutes

**What You Need**:
- Chrome 88+ or Firefox 109+
- The `aws-portal-extension` folder
- Access to your AWS SSO portal
