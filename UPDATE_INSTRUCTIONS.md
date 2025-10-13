# How to Update to v1.0.1

## What Was Fixed
Version 1.0.1 fixes a **critical bug** that caused the page to freeze when clicking star icons to favorite accounts.

## Quick Update Steps

### Chrome Users

1. **Go to Extensions Page**
   ```
   chrome://extensions/
   ```

2. **Find "AWS Portal Favorites"**

3. **Reload the Extension**
   - Click the reload icon (🔄) next to the extension
   - OR click "Remove" and then re-add by clicking "Load unpacked"

4. **Verify the Update**
   - Check version shows "1.0.1"
   - Visit your AWS portal
   - Click a star - it should work smoothly without freezing!

### Firefox Users

1. **Go to Debugging Page**
   ```
   about:debugging#/runtime/this-firefox
   ```

2. **Find the Extension**
   - Look for "AWS Portal Favorites"

3. **Reload**
   - Click the "Reload" button
   - OR click "Remove" and reload as temporary add-on

4. **Verify the Update**
   - Visit your AWS portal
   - Test clicking stars - no more freezing!

## What Changed?

### Technical Details
The fix prevents an infinite loop that was caused by:
1. Sorting triggering DOM changes
2. MutationObserver detecting those changes
3. Observer triggering another sort
4. Repeat infinitely → freeze!

**Solution**: Added 4 layers of protection:
- `isSorting` flag to prevent re-entrant calls
- Early return if already sorting
- Observer skip during sorting
- Disconnect/reconnect observer around sort

See [BUGFIX_v1.0.1.md](BUGFIX_v1.0.1.md) for complete technical details.

## Before vs After

### Before (v1.0.0) ❌
```
Click star → Page freezes → Must refresh browser
```

### After (v1.0.1) ✅
```
Click star → Star turns gold → Account moves to top → Page responsive
```

## Verification Checklist

After updating, verify everything works:

- [ ] Extension version shows "1.0.1" in chrome://extensions/
- [ ] Star icons appear on AWS portal
- [ ] Clicking a star doesn't freeze the page
- [ ] Star turns gold when clicked
- [ ] Account moves to top of list
- [ ] Can click multiple stars without issues
- [ ] Refresh page - favorites are still saved
- [ ] No errors in Console (F12)

## Troubleshooting

### "Still freezing after update"
- Hard refresh the AWS portal (Ctrl+Shift+R or Cmd+Shift+R)
- Clear browser cache
- Remove and re-add the extension completely

### "Can't see version number"
- Go to chrome://extensions/
- Enable "Developer mode"
- Version appears under extension name

### "Extension won't reload"
- Try removing and re-adding instead of reloading
- Make sure you're selecting the right folder
- Check Console for error messages

## Need Help?

1. Check [BUGFIX_v1.0.1.md](BUGFIX_v1.0.1.md) for technical details
2. See [TESTING.md](TESTING.md) for comprehensive testing
3. Review [README.md](README.md) troubleshooting section
4. Open browser Console (F12) and check for errors

---

**Important**: This is a critical bug fix. All users should update to v1.0.1.

**Update Time**: ~1 minute
**Difficulty**: Easy (just reload the extension)
**Risk**: None (can always revert to v1.0.0 if needed)
