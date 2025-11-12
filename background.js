// Default settings
const DEFAULT_SETTINGS = {
  postureInterval: 20,
  eyeRestInterval: 30,
  stretchingInterval: 45,
  hydrationInterval: 60,
  enabledBreaks: {
    posture: true,
    eyeRest: true,
    stretching: true,
    hydration: true
  },
  useNotifications: false,
  theme: 'light',
  activityDetection: true,
  inactivityThreshold: 5 // minutes
};

let lastActivityTime = Date.now();
let settings = DEFAULT_SETTINGS;

// Initialize extension
chrome.runtime.onInstalled.addListener(async () => {
  // Load settings or set defaults
  const result = await chrome.storage.sync.get('settings');
  settings = { ...DEFAULT_SETTINGS, ...result.settings };
  await chrome.storage.sync.set({ settings });
  
  // Initialize statistics
  const stats = await chrome.storage.local.get('statistics');
  if (!stats.statistics) {
    await chrome.storage.local.set({
      statistics: {
        totalReminders: 0,
        postureReminders: 0,
        eyeRestReminders: 0,
        stretchingReminders: 0,
        hydrationReminders: 0,
        dismissedReminders: 0,
        lastReminderTime: null
      }
    });
  }
  
  setupAlarms();
});

// Setup alarms based on settings
async function setupAlarms() {
  chrome.alarms.clearAll();
  
  if (settings.enabledBreaks.posture) {
    chrome.alarms.create("postureReminder", { periodInMinutes: settings.postureInterval });
  }
  if (settings.enabledBreaks.eyeRest) {
    chrome.alarms.create("eyeRestReminder", { periodInMinutes: settings.eyeRestInterval });
  }
  if (settings.enabledBreaks.stretching) {
    chrome.alarms.create("stretchingReminder", { periodInMinutes: settings.stretchingInterval });
  }
  if (settings.enabledBreaks.hydration) {
    chrome.alarms.create("hydrationReminder", { periodInMinutes: settings.hydrationInterval });
  }
}

// Handle all alarm triggers
chrome.alarms.onAlarm.addListener(async (alarm) => {
  // Handle snooze alarms
  if (alarm.name.startsWith('snooze_')) {
    const reminderType = alarm.name.replace('snooze_', '');
    await updateStatistics(reminderType);
    
    if (settings.useNotifications) {
      showNotification(reminderType);
    } else {
      showPopupReminder(reminderType);
    }
    return;
  }
  
  // Check if reminders are paused
  const pauseData = await chrome.storage.local.get('pauseUntil');
  if (pauseData.pauseUntil && new Date() < new Date(pauseData.pauseUntil)) {
    return; // Skip reminder if paused
  }
  
  // Check if user is active (if activity detection is enabled)
  if (settings.activityDetection) {
    const timeSinceLastActivity = (Date.now() - lastActivityTime) / (1000 * 60);
    if (timeSinceLastActivity > settings.inactivityThreshold) {
      return; // Skip reminder if user is inactive
    }
  }
  
  const reminderType = alarm.name.replace('Reminder', '');
  await updateStatistics(reminderType);
  
  if (settings.useNotifications) {
    showNotification(reminderType);
  } else {
    showPopupReminder(reminderType);
  }
});

// Show popup reminder
function showPopupReminder(type) {
  chrome.windows.create({
    url: `reminder.html?type=${type}&theme=${settings.theme}`,
    type: "popup",
    width: 350,
    height: 250
  });
}

// Show browser notification
function showNotification(type) {
  const notifications = {
    posture: {
      title: "Posture Check! 🧍‍♂️",
      message: "Time to sit up straight and relax your shoulders!"
    },
    eyeRest: {
      title: "Eye Break! 👀",
      message: "Look away from your screen for 20 seconds. Focus on something distant."
    },
    stretching: {
      title: "Stretch Time! 🤸‍♂️",
      message: "Stand up and do some light stretching. Move those muscles!"
    },
    hydration: {
      title: "Hydration Reminder! 💧",
      message: "Time to drink some water. Stay hydrated!"
    }
  };
  
  const notification = notifications[type];
  chrome.notifications.create({
    type: 'basic',
    iconUrl: 'icon.png',
    title: notification.title,
    message: notification.message
  });
}

// Track user activity
chrome.tabs.onActivated.addListener(() => {
  lastActivityTime = Date.now();
});

chrome.tabs.onUpdated.addListener(() => {
  lastActivityTime = Date.now();
});

// Update statistics
async function updateStatistics(type) {
  const result = await chrome.storage.local.get('statistics');
  const stats = result.statistics;
  
  stats.totalReminders++;
  stats[`${type}Reminders`]++;
  stats.lastReminderTime = new Date().toISOString();
  
  await chrome.storage.local.set({ statistics: stats });
}

// Handle settings changes
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'sync' && changes.settings) {
    settings = changes.settings.newValue;
    setupAlarms();
  }
});

// Message handling for popup and options
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getSettings') {
    sendResponse(settings);
  } else if (request.action === 'testReminder') {
    showPopupReminder(request.type || 'posture');
  } else if (request.action === 'getStatistics') {
    chrome.storage.local.get('statistics').then(result => {
      sendResponse(result.statistics);
    });
    return true; // Will respond asynchronously
  } else if (request.action === 'createSnoozeAlarm') {
    chrome.alarms.create(`snooze_${request.reminderType}`, {
      delayInMinutes: request.minutes
    });
  }
});
