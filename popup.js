// DOM elements
const elements = {
  statusIndicator: document.getElementById('statusIndicator'),
  statusText: document.getElementById('statusText'),
  statsGrid: document.getElementById('statsGrid'),
  nextReminderTime: document.getElementById('nextReminderTime'),
  nextReminderType: document.getElementById('nextReminderType'),
  testReminder: document.getElementById('testReminder'),
  pauseReminders: document.getElementById('pauseReminders'),
  openSettings: document.getElementById('openSettings'),
  reminderTypes: document.querySelectorAll('.reminder-type')
};

let currentSettings = {};
let currentStats = {};
let isPaused = false;

// Initialize popup
document.addEventListener('DOMContentLoaded', async () => {
  await loadData();
  setupEventListeners();
  updateDisplay();
  
  // Update display every 30 seconds
  setInterval(updateDisplay, 30000);
});

// Load settings and statistics
async function loadData() {
  try {
    // Get settings
    currentSettings = await new Promise((resolve) => {
      chrome.runtime.sendMessage({ action: 'getSettings' }, resolve);
    });
    
    // Get statistics
    currentStats = await new Promise((resolve) => {
      chrome.runtime.sendMessage({ action: 'getStatistics' }, resolve);
    });
    
    // Check if paused
    const pauseData = await chrome.storage.local.get('pauseUntil');
    if (pauseData.pauseUntil && new Date() < new Date(pauseData.pauseUntil)) {
      isPaused = true;
    }
    
  } catch (error) {
    console.error('Error loading data:', error);
  }
}

// Update display with current data
function updateDisplay() {
  updateStatus();
  updateStats();
  updateNextReminder();
}

// Update status indicator
function updateStatus() {
  if (isPaused) {
    elements.statusIndicator.className = 'status-indicator status-paused';
    elements.statusText.textContent = 'Paused';
  } else {
    elements.statusIndicator.className = 'status-indicator status-active';
    elements.statusText.textContent = 'Active';
  }
}

// Update statistics display
function updateStats() {
  const stats = currentStats || {};
  
  elements.statsGrid.innerHTML = `
    <div class="stat-item">
      <span class="stat-number">${stats.totalReminders || 0}</span>
      <div class="stat-label">Total Today</div>
    </div>
    <div class="stat-item">
      <span class="stat-number">${stats.acknowledgedReminders || 0}</span>
      <div class="stat-label">Completed</div>
    </div>
    <div class="stat-item">
      <span class="stat-number">${stats.postureReminders || 0}</span>
      <div class="stat-label">Posture</div>
    </div>
    <div class="stat-item">
      <span class="stat-number">${stats.eyeRestReminders || 0}</span>
      <div class="stat-label">Eye Rest</div>
    </div>
  `;
}

// Update next reminder time
function updateNextReminder() {
  if (isPaused) {
    elements.nextReminderTime.textContent = 'PAUSED';
    elements.nextReminderType.textContent = 'Reminders are paused';
    return;
  }

  // Get next alarm time (simplified - in a real implementation, you'd query chrome.alarms)
  const settings = currentSettings || {};
  const enabledBreaks = settings.enabledBreaks || {};
  
  // Find the shortest interval among enabled breaks
  let shortestInterval = Infinity;
  let nextType = 'posture';
  
  if (enabledBreaks.posture && settings.postureInterval < shortestInterval) {
    shortestInterval = settings.postureInterval;
    nextType = 'posture';
  }
  if (enabledBreaks.eyeRest && settings.eyeRestInterval < shortestInterval) {
    shortestInterval = settings.eyeRestInterval;
    nextType = 'eye rest';
  }
  if (enabledBreaks.stretching && settings.stretchingInterval < shortestInterval) {
    shortestInterval = settings.stretchingInterval;
    nextType = 'stretching';
  }
  if (enabledBreaks.hydration && settings.hydrationInterval < shortestInterval) {
    shortestInterval = settings.hydrationInterval;
    nextType = 'hydration';
  }
  
  if (shortestInterval !== Infinity) {
    elements.nextReminderTime.textContent = `~${shortestInterval} min`;
    elements.nextReminderType.textContent = `Next: ${nextType}`;
  } else {
    elements.nextReminderTime.textContent = 'NONE';
    elements.nextReminderType.textContent = 'No reminders enabled';
  }
}

// Setup event listeners
function setupEventListeners() {
  // Test reminder button
  elements.testReminder.addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'testReminder', type: 'posture' });
    window.close();
  });
  
  // Pause/resume button
  elements.pauseReminders.addEventListener('click', async () => {
    if (isPaused) {
      // Resume reminders
      await chrome.storage.local.remove('pauseUntil');
      isPaused = false;
      elements.pauseReminders.innerHTML = '⏸️ Pause for 1 hour';
    } else {
      // Pause for 1 hour
      const pauseUntil = new Date(Date.now() + 60 * 60 * 1000);
      await chrome.storage.local.set({ pauseUntil: pauseUntil.toISOString() });
      isPaused = true;
      elements.pauseReminders.innerHTML = '▶️ Resume reminders';
    }
    updateStatus();
  });
  
  // Open settings
  elements.openSettings.addEventListener('click', (e) => {
    e.preventDefault();
    chrome.runtime.openOptionsPage();
    window.close();
  });
  
  // Reminder type quick tests
  elements.reminderTypes.forEach(typeElement => {
    typeElement.addEventListener('click', () => {
      const type = typeElement.dataset.type;
      chrome.runtime.sendMessage({ action: 'testReminder', type });
      window.close();
    });
  });
}

// Update pause button text based on current state
function updatePauseButton() {
  if (isPaused) {
    elements.pauseReminders.innerHTML = '▶️ Resume reminders';
  } else {
    elements.pauseReminders.innerHTML = '⏸️ Pause for 1 hour';
  }
}
