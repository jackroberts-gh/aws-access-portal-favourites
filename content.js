// AWS Portal Favorites - Content Script
(function() {
  'use strict';

  const STORAGE_KEYS = {
    FAVORITES: 'aws_portal_favorites',
    CLICKS: 'aws_portal_clicks',
    SORT_MODE: 'aws_portal_sort_mode'
  };
  const SORT_MODES = {
    CLICK_COUNT: 'click_count',
    LAST_ACCESSED: 'last_accessed'
  };
  let favorites = new Set();
  let clickData = {}; // { accountId: { count: number, lastClicked: timestamp } }
  let sortMode = SORT_MODES.CLICK_COUNT; // Default to click count
  let observer = null;
  let isSorting = false; // Flag to prevent re-sorting during sort

  // Load favorites from storage
  async function loadFavorites() {
    try {
      const result = await chrome.storage.sync.get(STORAGE_KEYS.FAVORITES);
      favorites = new Set(result[STORAGE_KEYS.FAVORITES] || []);
      console.log('Loaded favorites:', Array.from(favorites));
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  }

  // Save favorites to storage
  async function saveFavorites() {
    try {
      await chrome.storage.sync.set({ [STORAGE_KEYS.FAVORITES]: Array.from(favorites) });
      console.log('Saved favorites:', Array.from(favorites));
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  }

  // Load click data from storage
  async function loadClickData() {
    try {
      const result = await chrome.storage.sync.get(STORAGE_KEYS.CLICKS);
      clickData = result[STORAGE_KEYS.CLICKS] || {};
      console.log('Loaded click data:', clickData);
    } catch (error) {
      console.error('Error loading click data:', error);
    }
  }

  // Save click data to storage
  async function saveClickData() {
    try {
      await chrome.storage.sync.set({ [STORAGE_KEYS.CLICKS]: clickData });
      console.log('Saved click data:', clickData);
    } catch (error) {
      console.error('Error saving click data:', error);
    }
  }

  // Load sort mode from storage
  async function loadSortMode() {
    try {
      const result = await chrome.storage.sync.get(STORAGE_KEYS.SORT_MODE);
      sortMode = result[STORAGE_KEYS.SORT_MODE] || SORT_MODES.CLICK_COUNT;
      console.log('Loaded sort mode:', sortMode);
    } catch (error) {
      console.error('Error loading sort mode:', error);
    }
  }

  // Save sort mode to storage
  async function saveSortMode() {
    try {
      await chrome.storage.sync.set({ [STORAGE_KEYS.SORT_MODE]: sortMode });
      console.log('Saved sort mode:', sortMode);
    } catch (error) {
      console.error('Error saving sort mode:', error);
    }
  }

  // Track account click
  async function trackAccountClick(accountId) {
    if (!accountId) return;

    if (!clickData[accountId]) {
      clickData[accountId] = { count: 0, lastClicked: null };
    }

    clickData[accountId].count++;
    clickData[accountId].lastClicked = Date.now();

    await saveClickData();
    console.log(`Account ${accountId} clicked. Total clicks: ${clickData[accountId].count}`);

    // Update badge immediately (but don't re-sort)
    updateClickBadges();
  }

  // Get account identifier from account element
  function getAccountId(accountElement) {
    const accountButton = accountElement.querySelector('[data-testid="account-list-cell"]');
    if (!accountButton) return null;

    // Get account name
    const nameElement = accountButton.querySelector('strong div div span');
    const accountName = nameElement ? nameElement.textContent.trim() : '';

    // Get account number
    const accountInfo = accountButton.querySelector('p div');
    const accountNumberElement = accountInfo ? accountInfo.querySelector('div span') : null;
    const accountNumber = accountNumberElement ? accountNumberElement.textContent.trim() : '';

    if (accountName && accountNumber) {
      return `${accountName}|${accountNumber}`;
    }
    return null;
  }

  // Create star icon element
  function createStarIcon(accountId, isFavorite) {
    const starContainer = document.createElement('button');
    starContainer.className = 'aws-portal-favorite-star';
    starContainer.setAttribute('aria-label', isFavorite ? 'Remove from favorites' : 'Add to favorites');
    starContainer.setAttribute('title', isFavorite ? 'Remove from favorites' : 'Add to favorites');
    starContainer.setAttribute('data-account-id', accountId);

    const starSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    starSvg.setAttribute('viewBox', '0 0 24 24');
    starSvg.setAttribute('width', '20');
    starSvg.setAttribute('height', '20');

    const starPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    starPath.setAttribute('d', 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z');

    if (isFavorite) {
      starPath.setAttribute('fill', '#FFB000');
      starPath.setAttribute('stroke', '#FFB000');
    } else {
      starPath.setAttribute('fill', 'none');
      starPath.setAttribute('stroke', '#545B64');
    }
    starPath.setAttribute('stroke-width', '2');
    starPath.setAttribute('stroke-linecap', 'round');
    starPath.setAttribute('stroke-linejoin', 'round');

    starSvg.appendChild(starPath);
    starContainer.appendChild(starSvg);

    // Add click handler
    starContainer.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleFavorite(accountId, starContainer);
    });

    return starContainer;
  }

  // Toggle favorite status
  async function toggleFavorite(accountId, starContainer) {
    const isFavorite = favorites.has(accountId);

    if (isFavorite) {
      favorites.delete(accountId);
    } else {
      favorites.add(accountId);
    }

    await saveFavorites();

    // Update star appearance
    const starPath = starContainer.querySelector('path');
    if (favorites.has(accountId)) {
      starPath.setAttribute('fill', '#FFB000');
      starPath.setAttribute('stroke', '#FFB000');
      starContainer.setAttribute('aria-label', 'Remove from favorites');
      starContainer.setAttribute('title', 'Remove from favorites');
    } else {
      starPath.setAttribute('fill', 'none');
      starPath.setAttribute('stroke', '#545B64');
      starContainer.setAttribute('aria-label', 'Add to favorites');
      starContainer.setAttribute('title', 'Add to favorites');
    }

    // Re-sort accounts after a short delay to allow for animation
    setTimeout(() => sortAccounts(), 100);
  }

  // Add star icons to account elements
  function addStarIcons() {
    const accountElements = document.querySelectorAll('[data-testid="account-list"]  > div > div');

    accountElements.forEach(accountElement => {
      const accountButton = accountElement.querySelector('[data-testid="account-list-cell"]');
      if (!accountButton) return;

      const accountId = getAccountId(accountElement);
      if (!accountId) return;

      // Check if star already exists for this specific account
      const existingStar = accountButton.querySelector('.aws-portal-favorite-star');
      if (existingStar) {
        // Star exists, but verify it has the correct state
        const isFavorite = favorites.has(accountId);
        const starPath = existingStar.querySelector('path');
        if (starPath) {
          // Update star state if it doesn't match current favorite status
          const isFilledStar = starPath.getAttribute('fill') === '#FFB000';
          if (isFavorite !== isFilledStar) {
            starPath.setAttribute('fill', isFavorite ? '#FFB000' : 'none');
            starPath.setAttribute('stroke', isFavorite ? '#FFB000' : '#545B64');
            existingStar.setAttribute('aria-label', isFavorite ? 'Remove from favorites' : 'Add to favorites');
            existingStar.setAttribute('title', isFavorite ? 'Remove from favorites' : 'Add to favorites');
          }
        }

        // Also ensure badge is correct
        const clicks = clickData[accountId]?.count || 0;
        const lastClicked = clickData[accountId]?.lastClicked || null;
        if (clicks > 0) {
          addClickBadge(accountButton, clicks, lastClicked);
        }
        return;
      }

      // Add click tracking to account button (but not the star)
      // Track clicks when user actually clicks the account to expand it (not collapse)
      if (!accountButton.hasAttribute('data-click-tracked')) {
        accountButton.setAttribute('data-click-tracked', 'true');
        accountButton.addEventListener('click', (e) => {
          // Only track if not clicking the star icon
          if (!e.target.closest('.aws-portal-favorite-star')) {
            // Check if the account is currently expanded
            const isExpanded = accountButton.getAttribute('aria-expanded') === 'true';

            // Only count clicks that expand the account (not collapse)
            if (!isExpanded) {
              trackAccountClick(accountId);
            }
          }
        });
      }

      const isFavorite = favorites.has(accountId);
      const starIcon = createStarIcon(accountId, isFavorite);

      // Insert star icon into the account button
      // Position it after the expand arrow and AWS icon
      const accountInfoDiv = accountButton.querySelector('.awsui_vertical_18582_whr0e_192');
      if (accountInfoDiv) {
        starIcon.style.position = 'absolute';
        starIcon.style.right = '16px';
        starIcon.style.top = '50%';
        starIcon.style.transform = 'translateY(-50%)';
        accountButton.style.position = 'relative';
        accountButton.appendChild(starIcon);
      }

      // Add click count badge if account has been clicked
      const clicks = clickData[accountId]?.count || 0;
      const lastClicked = clickData[accountId]?.lastClicked || null;
      if (clicks > 0) {
        addClickBadge(accountButton, clicks, lastClicked);
      }
    });
  }

  // Format relative time from timestamp
  function formatRelativeTime(timestamp) {
    if (!timestamp) return 'Never';

    const now = Date.now();
    const diff = now - timestamp;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);

    if (seconds < 60) return 'Just now';
    if (minutes < 60) return `${minutes} min${minutes !== 1 ? 's' : ''} ago`;
    if (hours < 24) return `${hours} hr${hours !== 1 ? 's' : ''} ago`;
    if (days < 30) return `${days} day${days !== 1 ? 's' : ''} ago`;
    if (months < 12) return `${months} month${months !== 1 ? 's' : ''} ago`;
    return `${years} year${years !== 1 ? 's' : ''} ago`;
  }

  // Add click count badge to account button
  function addClickBadge(accountButton, clickCount, lastClicked) {
    // Remove existing badge if present
    const existingBadge = accountButton.querySelector('.aws-portal-click-badge');
    if (existingBadge) {
      existingBadge.remove();
    }

    const badge = document.createElement('span');
    badge.className = 'aws-portal-click-badge';

    // Show different content based on sort mode
    if (sortMode === SORT_MODES.LAST_ACCESSED && lastClicked) {
      badge.textContent = formatRelativeTime(lastClicked);
      badge.title = `Last accessed ${formatRelativeTime(lastClicked)}`;
    } else {
      badge.textContent = clickCount;
      badge.title = `Accessed ${clickCount} time${clickCount !== 1 ? 's' : ''}`;
    }

    badge.style.position = 'absolute';
    badge.style.right = '52px';
    badge.style.top = '50%';
    badge.style.transform = 'translateY(-50%)';
    accountButton.appendChild(badge);
  }

  // Update all click badges with current counts
  function updateClickBadges() {
    const accountElements = document.querySelectorAll('[data-testid="account-list"] > div > div');

    accountElements.forEach(accountElement => {
      const accountId = getAccountId(accountElement);
      if (!accountId) return;

      const accountButton = accountElement.querySelector('[data-testid="account-list-cell"]');
      if (!accountButton) return;

      const clicks = clickData[accountId]?.count || 0;
      const lastClicked = clickData[accountId]?.lastClicked || null;

      // Update or add badge
      if (clicks > 0) {
        addClickBadge(accountButton, clicks, lastClicked);
      } else {
        // Remove badge if count is 0
        const existingBadge = accountButton.querySelector('.aws-portal-click-badge');
        if (existingBadge) {
          existingBadge.remove();
        }
      }
    });
  }

  // Sort accounts with favorites at the top
  function sortAccounts() {
    const accountList = document.querySelector('[data-testid="account-list"]');
    if (!accountList || isSorting) return;

    // Set flag and temporarily disconnect observer to prevent infinite loop
    isSorting = true;
    if (observer) {
      observer.disconnect();
    }

    const accountElements = Array.from(accountList.querySelectorAll(':scope > div > div'));

    // Sort accounts based on sort mode
    accountElements.sort((a, b) => {
      const aId = getAccountId(a);
      const bId = getAccountId(b);

      const aIsFavorite = favorites.has(aId);
      const bIsFavorite = favorites.has(bId);

      // Favorites always come first
      if (aIsFavorite && !bIsFavorite) return -1;
      if (!aIsFavorite && bIsFavorite) return 1;

      // Get sort metrics
      const aClicks = clickData[aId]?.count || 0;
      const bClicks = clickData[bId]?.count || 0;
      const aLastClick = clickData[aId]?.lastClicked || 0;
      const bLastClick = clickData[bId]?.lastClicked || 0;
      const aName = aId ? aId.split('|')[0] : '';
      const bName = bId ? bId.split('|')[0] : '';

      // Sort by the selected mode
      if (sortMode === SORT_MODES.LAST_ACCESSED) {
        // Primary: Last accessed (most recent first)
        if (aLastClick !== bLastClick) {
          return bLastClick - aLastClick; // More recent first
        }
        // Secondary: Click count (higher first)
        if (aClicks !== bClicks) {
          return bClicks - aClicks;
        }
        // Tertiary: Alphabetically
        return aName.localeCompare(bName);
      } else {
        // CLICK_COUNT mode
        // Primary: Click count (higher first)
        if (aClicks !== bClicks) {
          return bClicks - aClicks;
        }
        // Secondary: Last accessed (most recent first)
        if (aLastClick !== bLastClick) {
          return bLastClick - aLastClick;
        }
        // Tertiary: Alphabetically
        return aName.localeCompare(bName);
      }
    });

    // Re-append elements in sorted order
    accountElements.forEach(element => {
      accountList.appendChild(element.parentElement);
    });

    // Reconnect observer and clear flag after sorting is complete
    setTimeout(() => {
      isSorting = false;
      // Re-setup the observer in case the account list was replaced
      setupAccountListObserver();
    }, 100);
  }

  // Listen for sort mode changes from popup
  chrome.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === 'sync' && changes[STORAGE_KEYS.SORT_MODE]) {
      sortMode = changes[STORAGE_KEYS.SORT_MODE].newValue;
      console.log('Sort mode changed to:', sortMode);
      updateClickBadges(); // Update badge display based on new sort mode
      sortAccounts();
    }
  });

  // Set up observer on the account list
  function setupAccountListObserver() {
    const accountList = document.querySelector('[data-testid="account-list"]');
    if (!accountList) return false;

    if (observer) {
      observer.disconnect();
    }

    observer = new MutationObserver((mutations) => {
      // Skip if we're currently sorting to prevent infinite loop
      if (isSorting) return;

      let shouldUpdate = false;
      let hasRemovals = false;

      mutations.forEach(mutation => {
        // Check for added nodes (new accounts or accounts being restored after filter)
        mutation.addedNodes.forEach(node => {
          if (node.nodeType === 1 && (
            node.querySelector('[data-testid="account-list-cell"]') ||
            node.matches('[data-testid="account-list-cell"]')
          )) {
            shouldUpdate = true;
          }
        });

        // Check for removed nodes (accounts being filtered out)
        // When nodes are removed and then re-added, we need to re-initialize
        mutation.removedNodes.forEach(node => {
          if (node.nodeType === 1 && (
            node.querySelector('[data-testid="account-list-cell"]') ||
            node.matches('[data-testid="account-list-cell"]')
          )) {
            hasRemovals = true;
            shouldUpdate = true;
          }
        });
      });

      if (shouldUpdate) {
        // If we had removals, delay slightly to let DOM settle before re-adding icons
        if (hasRemovals) {
          setTimeout(() => {
            addStarIcons();
            sortAccounts();
          }, 50);
        } else {
          addStarIcons();
          sortAccounts();
        }
      }
    });

    observer.observe(accountList, {
      childList: true,
      subtree: true
    });

    return true;
  }

  // Initialize the extension
  async function init() {
    await loadFavorites();
    await loadClickData();
    await loadSortMode();
    addStarIcons();
    sortAccounts();

    // Set up observer on the account list
    setupAccountListObserver();

    // Set up a higher-level observer to watch for the account list container being replaced
    const contentWrapper = document.querySelector('#content-wrapper');
    if (contentWrapper) {
      const containerObserver = new MutationObserver((mutations) => {
        mutations.forEach(mutation => {
          mutation.addedNodes.forEach(node => {
            if (node.nodeType === 1) {
              // Check if the account list was added
              const accountList = node.querySelector ? node.querySelector('[data-testid="account-list"]') : null;
              const isAccountList = node.matches ? node.matches('[data-testid="account-list"]') : false;

              if (accountList || isAccountList) {
                console.log('Account list container was replaced, re-initializing...');
                setTimeout(() => {
                  addStarIcons();
                  sortAccounts();
                  setupAccountListObserver();
                }, 100);
              }
            }
          });
        });
      });

      containerObserver.observe(contentWrapper, {
        childList: true,
        subtree: true
      });
    }
  }

  // Wait for the page to load and the account list to be present
  function waitForAccountList() {
    const checkInterval = setInterval(() => {
      const accountList = document.querySelector('[data-testid="account-list"]');
      if (accountList) {
        clearInterval(checkInterval);
        init();
      }
    }, 500);

    // Stop checking after 30 seconds
    setTimeout(() => clearInterval(checkInterval), 30000);
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', waitForAccountList);
  } else {
    waitForAccountList();
  }
})();
