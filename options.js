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
  inactivityThreshold: 5
};

// DOM elements
const elements = {
  postureInterval: document.getElementById('postureInterval'),
  eyeRestInterval: document.getElementById('eyeRestInterval'),
  stretchingInterval: document.getElementById('stretchingInterval'),
  hydrationInterval: document.getElementById('hydrationInterval'),
  enablePosture: document.getElementById('enablePosture'),
  enableEyeRest: document.getElementById('enableEyeRest'),
  enableStretching: document.getElementById('enableStretching'),
  enableHydration: document.getElementById('enableHydration'),
  usePopups: document.getElementById('usePopups'),
  useNotifications: document.getElementById('useNotifications'),
  lightTheme: document.getElementById('lightTheme'),
  darkTheme: document.getElementById('darkTheme'),
  activityDetection: document.getElementById('activityDetection'),
  inactivityThreshold: document.getElementById('inactivityThreshold'),
  saveSettings: document.getElementById('saveSettings'),
  resetSettings: document.getElementById('resetSettings'),
  testReminder: document.getElementById('testReminder'),
  toast: document.getElementById('toast')
};

// Statistics elements
const statsElements = {
  totalReminders: document.getElementById('totalReminders'),
  postureReminders: document.getElementById('postureReminders'),
  eyeRestReminders: document.getElementById('eyeRestReminders'),
  stretchingReminders: document.getElementById('stretchingReminders'),
  hydrationReminders: document.getElementById('hydrationReminders')
};

// Load settings on page load
document.addEventListener('DOMContentLoaded', async () => {
  await loadSettings();
  await loadStatistics();
});

// Load settings from storage
async function loadSettings() {
  try {
    const result = await chrome.storage.sync.get('settings');
    const settings = { ...DEFAULT_SETTINGS, ...result.settings };
    
    // Load interval values
    elements.postureInterval.value = settings.postureInterval;
    elements.eyeRestInterval.value = settings.eyeRestInterval;
    elements.stretchingInterval.value = settings.stretchingInterval;
    elements.hydrationInterval.value = settings.hydrationInterval;
    
    // Load enabled breaks
    elements.enablePosture.checked = settings.enabledBreaks.posture;
    elements.enableEyeRest.checked = settings.enabledBreaks.eyeRest;
    elements.enableStretching.checked = settings.enabledBreaks.stretching;
    elements.enableHydration.checked = settings.enabledBreaks.hydration;
    
    // Load notification preference
    if (settings.useNotifications) {
      elements.useNotifications.checked = true;
    } else {
      elements.usePopups.checked = true;
    }
    
    // Load theme
    if (settings.theme === 'dark') {
      elements.darkTheme.checked = true;
    } else {
      elements.lightTheme.checked = true;
    }
    
    // Load activity detection settings
    elements.activityDetection.checked = settings.activityDetection;
    elements.inactivityThreshold.value = settings.inactivityThreshold;
    
    // Apply theme to options page
    applyTheme(settings.theme);
    
  } catch (error) {
    console.error('Error loading settings:', error);
  }
}

// Load statistics from storage
async function loadStatistics() {
  try {
    const result = await chrome.storage.local.get('statistics');
    const stats = result.statistics || {
      totalReminders: 0,
      postureReminders: 0,
      eyeRestReminders: 0,
      stretchingReminders: 0,
      hydrationReminders: 0
    };
    
    statsElements.totalReminders.textContent = stats.totalReminders;
    statsElements.postureReminders.textContent = stats.postureReminders;
    statsElements.eyeRestReminders.textContent = stats.eyeRestReminders;
    statsElements.stretchingReminders.textContent = stats.stretchingReminders;
    statsElements.hydrationReminders.textContent = stats.hydrationReminders;
    
  } catch (error) {
    console.error('Error loading statistics:', error);
  }
}

// Save settings to storage
async function saveSettings() {
  try {
    const settings = {
      postureInterval: parseInt(elements.postureInterval.value),
      eyeRestInterval: parseInt(elements.eyeRestInterval.value),
      stretchingInterval: parseInt(elements.stretchingInterval.value),
      hydrationInterval: parseInt(elements.hydrationInterval.value),
      enabledBreaks: {
        posture: elements.enablePosture.checked,
        eyeRest: elements.enableEyeRest.checked,
        stretching: elements.enableStretching.checked,
        hydration: elements.enableHydration.checked
      },
      useNotifications: elements.useNotifications.checked,
      theme: elements.darkTheme.checked ? 'dark' : 'light',
      activityDetection: elements.activityDetection.checked,
      inactivityThreshold: parseInt(elements.inactivityThreshold.value)
    };
    
    await chrome.storage.sync.set({ settings });
    showToast('Settings saved successfully!');
    
    // Apply theme immediately
    applyTheme(settings.theme);
    
  } catch (error) {
    console.error('Error saving settings:', error);
    showToast('Error saving settings!', 'error');
  }
}

// Reset settings to defaults
async function resetSettings() {
  try {
    await chrome.storage.sync.set({ settings: DEFAULT_SETTINGS });
    await loadSettings();
    showToast('Settings reset to defaults!');
  } catch (error) {
    console.error('Error resetting settings:', error);
    showToast('Error resetting settings!', 'error');
  }
}

// Test reminder
function testReminder() {
  chrome.runtime.sendMessage({ action: 'testReminder', type: 'posture' });
  showToast('Test reminder triggered!');
}

// Show toast notification
function showToast(message, type = 'success') {
  elements.toast.textContent = message;
  elements.toast.className = `toast ${type}`;
  elements.toast.classList.add('show');
  
  setTimeout(() => {
    elements.toast.classList.remove('show');
  }, 3000);
}

// Apply theme to options page
function applyTheme(theme) {
  if (theme === 'dark') {
    document.body.style.background = '#1a1a1a';
    document.querySelector('.container').style.background = '#2d2d2d';
    document.querySelector('.container').style.color = '#e0e0e0';
    
    // Update section borders
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
      section.style.borderBottomColor = '#404040';
    });
    
    // Update input styles
    const inputs = document.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
      input.style.background = '#404040';
      input.style.color = '#e0e0e0';
      input.style.borderColor = '#555';
    });
    
    // Update checkbox items
    const checkboxItems = document.querySelectorAll('.checkbox-item');
    checkboxItems.forEach(item => {
      item.style.background = '#404040';
    });
    
    // Update stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
      card.style.background = '#404040';
    });
    
  } else {
    document.body.style.background = '#f5f5f5';
    document.querySelector('.container').style.background = 'white';
    document.querySelector('.container').style.color = '#333';
    
    // Reset to light theme styles
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
      section.style.borderBottomColor = '#eee';
    });
    
    const inputs = document.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
      input.style.background = 'white';
      input.style.color = '#333';
      input.style.borderColor = '#e0e0e0';
    });
    
    const checkboxItems = document.querySelectorAll('.checkbox-item');
    checkboxItems.forEach(item => {
      item.style.background = '#f8f9fa';
    });
    
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
      card.style.background = '#f8f9fa';
    });
  }
}

// Event listeners
elements.saveSettings.addEventListener('click', saveSettings);
elements.resetSettings.addEventListener('click', resetSettings);
elements.testReminder.addEventListener('click', testReminder);

// Theme change listener
elements.lightTheme.addEventListener('change', () => {
  if (elements.lightTheme.checked) {
    applyTheme('light');
  }
});

elements.darkTheme.addEventListener('change', () => {
  if (elements.darkTheme.checked) {
    applyTheme('dark');
  }
});

// Auto-save on input changes (with debounce)
let saveTimeout;
const autoSaveInputs = [
  elements.postureInterval,
  elements.eyeRestInterval,
  elements.stretchingInterval,
  elements.hydrationInterval,
  elements.inactivityThreshold
];

autoSaveInputs.forEach(input => {
  input.addEventListener('input', () => {
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(saveSettings, 1000);
  });
});

// Auto-save on checkbox/radio changes
const autoSaveCheckboxes = [
  elements.enablePosture,
  elements.enableEyeRest,
  elements.enableStretching,
  elements.enableHydration,
  elements.usePopups,
  elements.useNotifications,
  elements.lightTheme,
  elements.darkTheme,
  elements.activityDetection
];

autoSaveCheckboxes.forEach(checkbox => {
  checkbox.addEventListener('change', saveSettings);
});

// Refresh statistics every 30 seconds
setInterval(loadStatistics, 30000);