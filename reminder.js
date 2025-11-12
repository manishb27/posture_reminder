// Reminder content for different types
const reminderContent = {
  posture: {
    icon: '🧍‍♂️',
    title: 'Posture Check!',
    subtitle: 'Sit up straight and relax your shoulders 😊',
    tips: '• Feet flat on the floor<br>• Shoulders back and relaxed<br>• Monitor at eye level',
    animation: 'bounce',
    sound: 'posture.mp3'
  },
  eyeRest: {
    icon: '👀',
    title: 'Eye Break Time!',
    subtitle: 'Look away from your screen for 20 seconds 👁️',
    tips: '• Focus on something 20+ feet away<br>• Blink frequently to moisten eyes<br>• Close your eyes and rest them',
    animation: 'pulse',
    sound: 'eye-rest.mp3'
  },
  stretching: {
    icon: '🤸‍♂️',
    title: 'Stretch Break!',
    subtitle: 'Stand up and move your body 💪',
    tips: '• Roll your shoulders<br>• Stretch your arms overhead<br>• Twist your torso gently',
    animation: 'shake',
    sound: 'stretching.mp3'
  },
  hydration: {
    icon: '💧',
    title: 'Hydration Time!',
    subtitle: 'Drink some water to stay healthy 🥤',
    tips: '• Aim for 8 glasses per day<br>• Add lemon for extra flavor<br>• Keep a water bottle nearby',
    animation: 'pulse',
    sound: 'hydration.mp3'
  }
};

// Get URL parameters
const urlParams = new URLSearchParams(window.location.search);
const reminderType = urlParams.get('type') || 'posture';
const theme = urlParams.get('theme') || 'light';

// Initialize reminder
function initializeReminder() {
  const content = reminderContent[reminderType];
  if (!content) return;
  
  // Apply theme
  document.body.className = `${theme} ${reminderType}`;
  
  // Set content
  document.getElementById('reminderIcon').textContent = content.icon;
  document.getElementById('reminderIcon').className = `icon ${content.animation}`;
  document.getElementById('reminderTitle').textContent = content.title;
  document.getElementById('reminderSubtitle').textContent = content.subtitle;
  document.getElementById('reminderTips').innerHTML = content.tips;
  
  // Play sound if available
  const audio = document.getElementById('reminderSound');
  audio.src = content.sound;
  audio.volume = 0.3;
  audio.play().catch(() => {
    // Fallback to default sound or silent if audio fails
    console.log('Audio playback failed, continuing silently');
  });
  
  // Update statistics
  updateStatistics(reminderType);
  
  // Auto-close after 10 seconds
  setTimeout(() => {
    window.close();
  }, 10000);
}

// Acknowledge reminder (user clicked "Got it!")
function acknowledgeReminder() {
  updateStatistics(reminderType, 'acknowledged');
  window.close();
}

// Snooze reminder for 5 minutes
function snoozeReminder() {
  updateStatistics(reminderType, 'snoozed');
  
  // Create a snooze alarm
  chrome.runtime.sendMessage({
    action: 'createSnoozeAlarm',
    reminderType: reminderType,
    minutes: 5
  });
  
  window.close();
}

// Update statistics
async function updateStatistics(type, action = 'shown') {
  try {
    const result = await chrome.storage.local.get('statistics');
    const stats = result.statistics || {
      totalReminders: 0,
      postureReminders: 0,
      eyeRestReminders: 0,
      stretchingReminders: 0,
      hydrationReminders: 0,
      acknowledgedReminders: 0,
      snoozedReminders: 0,
      dismissedReminders: 0
    };
    
    if (action === 'shown') {
      stats.totalReminders++;
      stats[`${type}Reminders`]++;
    } else if (action === 'acknowledged') {
      stats.acknowledgedReminders++;
    } else if (action === 'snoozed') {
      stats.snoozedReminders++;
    }
    
    stats.lastReminderTime = new Date().toISOString();
    await chrome.storage.local.set({ statistics: stats });
    
  } catch (error) {
    console.error('Error updating statistics:', error);
  }
}

// Handle window closing (dismissed)
window.addEventListener('beforeunload', () => {
  updateStatistics(reminderType, 'dismissed');
});

// Keyboard shortcuts
document.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    acknowledgeReminder();
  } else if (event.key === 'Escape') {
    window.close();
  } else if (event.key === 's' || event.key === 'S') {
    snoozeReminder();
  }
});

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initializeReminder);
