# Testing Guide

## Quick Start Testing

### 1. Generate Icons First (Important!)

Before loading the extension, generate the icons:

```bash
# Option A: Open in browser
open create-icons.html
# Then right-click each image and save as icon16.png, icon48.png, icon128.png in the icons/ folder

# Option B: If you have ImageMagick installed
cd icons/
convert -size 16x16 xc:"#FF9900" -fill "#FFD700" -gravity center -pointsize 12 -font "Arial-Unicode" -draw "text 0,0 '★'" icon16.png
convert -size 48x48 xc:"#FF9900" -fill "#FFD700" -gravity center -pointsize 36 -font "Arial-Unicode" -draw "text 0,0 '★'" icon48.png
convert -size 128x128 xc:"#FF9900" -fill "#FFD700" -gravity center -pointsize 96 -font "Arial-Unicode" -draw "text 0,0 '★'" icon128.png
cd ..
```

### 2. Load Extension in Chrome

1. Open Chrome
2. Navigate to `chrome://extensions/`
3. Enable "Developer mode" (top-right toggle)
4. Click "Load unpacked"
5. Select the `aws-portal-extension` folder
6. You should see "AWS Portal Favorites" in your extensions list

### 3. Test on AWS Portal

1. Navigate to your AWS SSO portal (e.g., `https://<your-portal>.awsapps.com/start`)
2. Wait for the page to fully load
3. Look for star icons next to each account name

## Test Cases

### Test 1: Star Icons Appear
**Expected**: Each account should have a grey outlined star icon on the right side

**Steps**:
1. Navigate to AWS SSO portal
2. Verify star icons are visible next to each account

**Troubleshooting**:
- Open DevTools (F12) > Console
- Look for any JavaScript errors
- Check that content.js is injected

### Test 2: Favorite an Account
**Expected**: Star turns gold, account moves to top

**Steps**:
1. Click the star icon next to any account
2. Star should fill with gold color (#FFB000)
3. Account should move to the top of the list
4. Account should have a subtle orange background

### Test 3: Unfavorite an Account
**Expected**: Star turns grey, account returns to original position

**Steps**:
1. Click a gold star icon
2. Star should become grey outline again
3. Account should move back down the list

### Test 4: Multiple Favorites
**Expected**: All favorited accounts appear at top, sorted alphabetically

**Steps**:
1. Favorite 3-4 different accounts
2. All should appear at the top
3. They should be sorted alphabetically among themselves
4. Non-favorited accounts should appear below

### Test 5: Persistence
**Expected**: Favorites remain after page reload

**Steps**:
1. Favorite several accounts
2. Refresh the page (F5)
3. Favorited accounts should still be at the top with gold stars

### Test 6: Search Functionality
**Expected**: Extension doesn't break AWS search

**Steps**:
1. Use the AWS portal's search/filter box
2. Type part of an account name
3. Verify filtering still works
4. Star icons should remain visible on filtered accounts

### Test 7: Account Expansion
**Expected**: Clicking account to expand roles still works

**Steps**:
1. Click an account name to expand roles
2. Roles should appear below the account
3. Star icon should not interfere with expansion

### Test 8: Chrome Sync
**Expected**: Favorites sync across devices (Chrome only)

**Steps**:
1. Favorite some accounts on Computer A
2. Sign in to Chrome on Computer B with same account
3. Wait a few minutes for sync
4. Visit AWS portal on Computer B
5. Same accounts should be favorited

## Debugging

### Check Extension Logs

1. Open `chrome://extensions/`
2. Find "AWS Portal Favorites"
3. Click "Inspect views: background page" or "service worker"
4. Check Console for errors

### Check Content Script

1. Navigate to AWS portal
2. Open DevTools (F12)
3. Go to Console tab
4. You should see log messages like:
   - "Loaded favorites: [...]"
   - "Saved favorites: [...]"

### Check Storage

1. Open DevTools (F12) on AWS portal
2. Go to Application tab
3. Expand Storage > Extension Storage
4. Find the extension ID
5. Check `aws_portal_favorites` key
6. Should show array of favorited account IDs

### Common Issues

#### Stars don't appear
- Check Console for errors
- Verify you're on `*.awsapps.com` domain
- Check if AWS changed their HTML structure
- Try refreshing the page

#### Favorites don't save
- Check browser storage permissions
- Look for storage errors in Console
- Verify Chrome Sync is enabled (for sync)

#### Sorting doesn't work
- Check Console for errors in `sortAccounts()` function
- Verify account list structure hasn't changed
- Try refreshing the page

#### Extension conflicts
- Disable other extensions temporarily
- Check for JavaScript errors
- Try in Incognito mode with only this extension enabled

## Manual Testing Checklist

- [ ] Icons appear next to all accounts
- [ ] Clicking star toggles favorite status
- [ ] Favorited accounts move to top
- [ ] Favorites persist after refresh
- [ ] Multiple favorites work correctly
- [ ] Unfavoriting works correctly
- [ ] Account expansion still works
- [ ] AWS search/filter still works
- [ ] No JavaScript errors in Console
- [ ] Works with slow loading pages
- [ ] Works with dynamic content
- [ ] Star icons are visually appealing
- [ ] Hover effects work on stars
- [ ] Keyboard accessibility works

## Browser Compatibility Testing

### Chrome
- [ ] Version 88+ (Manifest V3 requirement)
- [ ] Extension loads without errors
- [ ] All features work as expected

### Firefox
- [ ] Version 109+ (Manifest V3 support)
- [ ] Load as temporary extension
- [ ] All features work as expected
- [ ] No console errors

### Edge (Chromium)
- [ ] Latest version
- [ ] Same as Chrome testing

## Performance Testing

### Page Load Time
1. Open DevTools > Network tab
2. Note page load time without extension
3. Load page with extension enabled
4. Compare load times (should be <100ms difference)

### Memory Usage
1. Open Chrome Task Manager (Shift+Esc)
2. Find AWS portal tab
3. Note memory usage
4. Extension should add <5MB

## Reporting Issues

When reporting issues, include:
1. Browser name and version
2. Extension version
3. Console error messages
4. Steps to reproduce
5. Expected vs actual behavior
6. Screenshots if relevant

## Notes for AWS Portal Changes

If AWS updates their portal HTML structure:
- Check `data-testid` attributes still exist
- Update selectors in content.js if needed
- Common selectors to check:
  - `[data-testid="account-list"]`
  - `[data-testid="account-list-cell"]`
  - `.awsui_vertical_18582_whr0e_192` (account info container)
