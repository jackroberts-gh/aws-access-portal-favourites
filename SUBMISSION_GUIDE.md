# Extension Submission Guide

## What's Ready

✅ **aws-portal-favourites-v1.0.1.zip** - Distribution package ready for upload
✅ **STORE_LISTING.md** - Store descriptions and copy
✅ **PRIVACY_POLICY.md** - Privacy policy (required for both stores)
✅ Extension icons (16x16, 48x48, 128x128)

## What You Need to Prepare

### 1. Screenshots (REQUIRED)

Take 3-5 screenshots of the extension in action:

**Screenshot Ideas:**
1. **Full Portal View** - Show favorited accounts at the top with gold stars
2. **Before/After** - Split screen showing the difference
3. **Hover State** - Cursor over star icon showing interactivity
4. **Multiple Favorites** - Real usage example with several starred accounts
5. **Visual Feedback** - Close-up of the gold star and highlighting

**Technical Requirements:**
- Chrome: 1280x800 or 640x400 (PNG or JPG)
- Firefox: 1280x800 recommended
- Add annotations/arrows to highlight features
- Blur sensitive account names if needed

**How to Take Screenshots:**
1. Load the extension in developer mode
2. Visit your AWS SSO portal
3. Favorite 3-4 accounts
4. Use browser screenshot tool or OS screenshot (Cmd+Shift+4 on Mac)
5. Optionally edit with annotations using Preview, Photoshop, or online tools

### 2. Developer Accounts

**Chrome Web Store:**
- URL: https://chrome.google.com/webstore/devconsole/
- Cost: $5 USD one-time registration fee
- Sign in with Google account

**Firefox Add-ons:**
- URL: https://addons.mozilla.org/developers/
- Cost: FREE
- Sign in with Firefox Account (create at https://accounts.firefox.com/)

### 3. Privacy Policy Hosting

Both stores require a **publicly accessible** privacy policy URL. Options:

**Option A: GitHub (Recommended)**
1. Push PRIVACY_POLICY.md to your GitHub repository
2. Use the raw GitHub URL: `https://raw.githubusercontent.com/[username]/[repo]/main/PRIVACY_POLICY.md`

**Option B: GitHub Pages**
1. Enable GitHub Pages in repository settings
2. Use: `https://[username].github.io/[repo]/PRIVACY_POLICY.html`

**Option C: Your Website**
1. Host PRIVACY_POLICY.md on your own domain
2. Convert to HTML if needed

---

## Chrome Web Store Submission Steps

### Step 1: Prepare Package
- ✅ Already done: `aws-portal-favourites-v1.0.1.zip`

### Step 2: Register as Developer
1. Go to https://chrome.google.com/webstore/devconsole/
2. Pay $5 USD registration fee
3. Accept developer agreement

### Step 3: Upload Extension
1. Click "New Item"
2. Upload `aws-portal-favourites-v1.0.1.zip`
3. Wait for automated checks to complete

### Step 4: Fill Store Listing

**Required Fields:**
- **Product name:** AWS Access Portal Favourites
- **Summary:** (Copy from STORE_LISTING.md - short description)
- **Description:** (Copy from STORE_LISTING.md - Chrome full description)
- **Category:** Productivity
- **Language:** English (United States)

**Icon:**
- Upload: `icons/icon128.png`

**Screenshots:**
- Upload 1-5 screenshots (1280x800 or 640x400)
- Add captions to each screenshot

**Privacy:**
- Select: "This extension collects user data"
- Justify: "Stores user's favorited AWS account IDs locally"
- **Privacy policy URL:** [Your hosted URL from step 3 above]

**Permissions Justification:**
- **storage:** "Required to save user's favorited AWS accounts across browser sessions"
- **host_permissions (*.awsapps.com):** "Required to add star icons and sort accounts on AWS SSO portal pages"

**Single Purpose Description:**
"This extension allows users to favorite AWS SSO accounts and automatically sorts favorites to the top of the list."

### Step 5: Submit for Review
1. Click "Submit for Review"
2. Review time: Usually hours to 1-2 days
3. You'll receive email notification when reviewed

### Step 6: After Approval
- Extension goes live immediately after approval
- You can update anytime by uploading new ZIP
- Monitor user reviews and ratings

---

## Firefox Add-ons Submission Steps

### Step 1: Update manifest.json
Before creating the ZIP, you need to update the extension ID:

```json
"browser_specific_settings": {
  "gecko": {
    "id": "{unique-guid}@yourdomain.com"
  }
}
```

Replace with your email or use a GUID generator.

### Step 2: Create Firefox Account
1. Go to https://addons.mozilla.org/developers/
2. Sign in or create Firefox Account (free)

### Step 3: Submit Add-on
1. Click "Submit a New Add-on"
2. Choose distribution: **"On this site"** (recommended for public listing)
3. Upload `aws-portal-favourites-v1.0.1.zip`

### Step 4: Version Details
- **Version notes:** "Initial public release - v1.0.1 with bug fixes"
- **Release channel:** Listed
- **License:** MIT License (or your choice)
- **Source code:** Optional (but recommended for transparency)

### Step 5: Add-on Details

**Name:** AWS Access Portal Favourites

**Summary:** (Copy from STORE_LISTING.md - short description)

**Description:** (Copy from STORE_LISTING.md - Firefox full description)

**Categories:**
- Primary: Other
- Secondary: Productivity (if available)

**Tags:** aws, sso, favorites, productivity, organization

**Icon:** Upload `icons/icon128.png`

**Screenshots:** Upload 1-5 screenshots with captions

**Privacy Policy:** [Your hosted URL]

**Support Email/URL:** Your email or GitHub issues URL

### Step 6: Submit for Review
1. Click "Submit Version"
2. Automated validation runs first
3. Manual review: 1-7 days typically
4. You'll receive email updates on review status

### Step 7: After Approval
- Add-on goes live on https://addons.mozilla.org/
- Users can install directly from Firefox Add-ons store
- Update by submitting new versions

---

## Post-Submission Checklist

### Monitoring
- [ ] Set up email notifications for both stores
- [ ] Monitor user reviews
- [ ] Watch for bug reports
- [ ] Check analytics (if stores provide them)

### Promotion
- [ ] Add Chrome Web Store badge to README
- [ ] Add Firefox Add-ons badge to README
- [ ] Share on relevant communities (Reddit, HackerNews, etc.)
- [ ] Post on company/personal blog

### Maintenance
- [ ] Respond to user reviews
- [ ] Fix reported bugs promptly
- [ ] Submit updates when AWS portal changes
- [ ] Keep privacy policy up to date

---

## Store Badges for README

After approval, add these badges to your README.md:

```markdown
[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/YOUR_EXTENSION_ID.svg)](https://chrome.google.com/webstore/detail/YOUR_EXTENSION_ID)
[![Firefox Add-ons](https://img.shields.io/amo/v/aws-access-portal-favourites.svg)](https://addons.mozilla.org/firefox/addon/aws-access-portal-favourites/)
[![Users](https://img.shields.io/chrome-web-store/users/YOUR_EXTENSION_ID.svg)](https://chrome.google.com/webstore/detail/YOUR_EXTENSION_ID)
```

---

## Common Rejection Reasons

### Chrome
- Missing or invalid privacy policy
- Insufficient permissions justification
- Screenshots don't show actual functionality
- Misleading description
- Code obfuscation

### Firefox
- Extension ID conflicts
- Missing required permissions
- Privacy policy not accessible
- Code quality issues
- Doesn't work as described

---

## Quick Reference URLs

**Chrome:**
- Developer Dashboard: https://chrome.google.com/webstore/devconsole/
- Program Policies: https://developer.chrome.com/docs/webstore/program-policies/
- Review Status: Check dashboard

**Firefox:**
- Developer Hub: https://addons.mozilla.org/developers/
- Add-on Policies: https://extensionworkshop.com/documentation/publish/add-on-policies/
- Review Status: https://addons.mozilla.org/developers/addons

---

## Support

If you get rejected:
1. Read the rejection email carefully
2. Fix the issues mentioned
3. Re-submit (you can submit as many times as needed)
4. Contact reviewer support if unclear

Both stores have developer support channels if you need help.

---

**You're ready to submit! Good luck! 🚀**
