// AWS Portal Favorites - Popup Settings Script
(function() {
  'use strict';

  const STORAGE_KEYS = {
    FAVORITES: 'aws_portal_favorites',
    CLICKS: 'aws_portal_clicks',
    SORT_MODE: 'aws_portal_sort_mode'
  };

  const sortModeSelect = document.getElementById('sort-mode');
  const favCountElement = document.getElementById('fav-count');
  const totalClicksElement = document.getElementById('total-clicks');

  // Load current settings
  async function loadSettings() {
    try {
      const result = await chrome.storage.sync.get([
        STORAGE_KEYS.SORT_MODE,
        STORAGE_KEYS.FAVORITES,
        STORAGE_KEYS.CLICKS
      ]);

      // Set sort mode
      const sortMode = result[STORAGE_KEYS.SORT_MODE] || 'click_count';
      sortModeSelect.value = sortMode;

      // Display stats
      const favorites = result[STORAGE_KEYS.FAVORITES] || [];
      favCountElement.textContent = favorites.length;

      const clickData = result[STORAGE_KEYS.CLICKS] || {};
      const totalClicks = Object.values(clickData).reduce((sum, data) => sum + (data.count || 0), 0);
      totalClicksElement.textContent = totalClicks;

    } catch (error) {
      console.error('Error loading settings:', error);
    }
  }

  // Save sort mode setting
  async function saveSortMode() {
    try {
      const sortMode = sortModeSelect.value;
      await chrome.storage.sync.set({ [STORAGE_KEYS.SORT_MODE]: sortMode });
      console.log('Sort mode saved:', sortMode);

      // Show visual feedback
      sortModeSelect.classList.add('saved');
      setTimeout(() => {
        sortModeSelect.classList.remove('saved');
      }, 300);
    } catch (error) {
      console.error('Error saving sort mode:', error);
    }
  }

  // Event listener for sort mode change
  sortModeSelect.addEventListener('change', saveSortMode);

  // Load settings when popup opens
  loadSettings();

  // Update stats when storage changes (in case user has multiple tabs open)
  chrome.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === 'sync') {
      loadSettings();
    }
  });
})();
