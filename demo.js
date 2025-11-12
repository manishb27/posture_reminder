// Demo configuration and state
let demoState = {
    timers: {},
    intervals: {
        posture: 20,
        eyeRest: 30,
        stretching: 45,
        hydration: 60
    },
    enabled: {
        posture: true,
        eyeRest: true,
        stretching: true,
        hydration: true
    },
    stats: {
        total: 0,
        posture: 0,
        eyeRest: 0,
        stretching: 0,
        hydration: 0,
        acknowledged: 0
    },
    isRunning: false,
    theme: 'light'
};

// Reminder content
const reminderContent = {
    posture: {
        icon: '🧍‍♂️',
        title: 'Posture Check!',
        subtitle: 'Sit up straight and relax your shoulders 😊',
        tips: ['Feet flat on the floor', 'Shoulders back and relaxed', 'Monitor at eye level'],
        animation: 'bounce',
        gradient: 'linear-gradient(135deg, #d9faff, #b6e2ff)',
        color: '#0077b6'
    },
    eyeRest: {
        icon: '👀',
        title: 'Eye Break Time!',
        subtitle: 'Look away from your screen for 20 seconds 👁️',
        tips: ['Focus on something 20+ feet away', 'Blink frequently to moisten eyes', 'Close your eyes and rest them'],
        animation: 'pulse',
        gradient: 'linear-gradient(135deg, #e3f2fd, #bbdefb)',
        color: '#2196F3'
    },
    stretching: {
        icon: '🤸‍♂️',
        title: 'Stretch Break!',
        subtitle: 'Stand up and move your body 💪',
        tips: ['Roll your shoulders', 'Stretch your arms overhead', 'Twist your torso gently'],
        animation: 'shake',
        gradient: 'linear-gradient(135deg, #e8f5e8, #c8e6c9)',
        color: '#4CAF50'
    },
    hydration: {
        icon: '💧',
        title: 'Hydration Time!',
        subtitle: 'Drink some water to stay healthy 🥤',
        tips: ['Aim for 8 glasses per day', 'Add lemon for extra flavor', 'Keep a water bottle nearby'],
        animation: 'pulse',
        gradient: 'linear-gradient(135deg, #e0f2f1, #b2dfdb)',
        color: '#00BCD4'
    }
};

// Initialize demo
document.addEventListener('DOMContentLoaded', () => {
    updateSettings();
    updateDisplay();
    loadTheme();
});

// Show reminder modal
function showReminder(type) {
    const content = reminderContent[type];
    if (!content) return;

    // Update statistics
    demoState.stats.total++;
    demoState.stats[type]++;
    updateStats();

    // Create modal content with theme support
    const modalContent = document.getElementById('modalContent');
    const isDark = demoState.theme === 'dark';
    const bodyBg = isDark ? '#2d2d2d' : 'white';
    const textColor = isDark ? '#e0e0e0' : '#333';
    const subtleTextColor = isDark ? '#ccc' : '#666';
    const progressBg = isDark ? '#555' : '#e0e0e0';
    
    modalContent.innerHTML = `
        <div class="reminder-header" style="background: ${content.gradient}; padding: 30px; text-align: center; color: ${content.color};">
            <div class="reminder-icon ${content.animation}" style="font-size: 80px; margin-bottom: 15px; animation-duration: 2s; animation-iteration-count: infinite;">${content.icon}</div>
            <h2 style="margin: 0; font-size: 24px; font-weight: 600;">${content.title}</h2>
            <p style="margin: 10px 0 0 0; font-size: 16px; opacity: 0.8;">${content.subtitle}</p>
        </div>
        <div class="reminder-body" style="padding: 25px; background: ${bodyBg}; color: ${textColor};">
            <div class="tips" style="margin-bottom: 20px;">
                <h4 style="margin: 0 0 10px 0; color: ${textColor};">💡 Quick Tips:</h4>
                <ul style="margin: 0; padding-left: 20px; color: ${subtleTextColor};">
                    ${content.tips.map(tip => `<li style="margin-bottom: 5px;">${tip}</li>`).join('')}
                </ul>
            </div>
            <div class="progress-bar" style="width: 100%; height: 4px; background: ${progressBg}; border-radius: 2px; margin: 15px 0; overflow: hidden;">
                <div class="progress-fill" style="height: 100%; background: ${content.color}; border-radius: 2px; animation: progress 8s linear;"></div>
            </div>
            <div class="reminder-buttons" style="display: flex; gap: 10px; justify-content: center;">
                <button class="btn btn-primary" onclick="acknowledgeReminder('${type}')" style="background: ${content.color}; color: white; border: none; padding: 12px 20px; border-radius: 8px; font-size: 14px; font-weight: 500; cursor: pointer;">
                    ✓ Got it!
                </button>
                <button class="btn btn-secondary" onclick="snoozeReminder('${type}')" style="background: ${isDark ? '#555' : '#e9ecef'}; color: ${isDark ? '#e0e0e0' : '#495057'}; border: 1px solid ${isDark ? '#666' : '#dee2e6'}; padding: 12px 20px; border-radius: 8px; font-size: 14px; font-weight: 500; cursor: pointer;">
                    ⏰ Snooze 5min
                </button>
                <button class="btn btn-secondary" onclick="dismissReminder()" style="background: ${isDark ? '#555' : '#e9ecef'}; color: ${isDark ? '#e0e0e0' : '#495057'}; border: 1px solid ${isDark ? '#666' : '#dee2e6'}; padding: 12px 20px; border-radius: 8px; font-size: 14px; font-weight: 500; cursor: pointer;">
                    ✕ Dismiss
                </button>
            </div>
        </div>
    `;

    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-15px); }
        }
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
        @keyframes progress {
            from { width: 0%; }
            to { width: 100%; }
        }
    `;
    document.head.appendChild(style);

    // Show modal
    document.getElementById('reminderModal').classList.add('show');

    // Auto-dismiss after 10 seconds
    setTimeout(() => {
        if (document.getElementById('reminderModal').classList.contains('show')) {
            dismissReminder();
        }
    }, 10000);

    // Play notification sound (if available)
    playNotificationSound();
}

// Acknowledge reminder
function acknowledgeReminder(type) {
    demoState.stats.acknowledged++;
    updateStats();
    dismissReminder();
    showToast(`Great job! ${reminderContent[type].title} completed! 🎉`);
}

// Snooze reminder
function snoozeReminder(type) {
    dismissReminder();
    showToast(`Reminder snoozed for 5 minutes ⏰`);
    
    // Set a 5-second snooze for demo purposes (normally would be 5 minutes)
    setTimeout(() => {
        showReminder(type);
    }, 5000);
}

// Dismiss reminder
function dismissReminder() {
    document.getElementById('reminderModal').classList.remove('show');
}

// Close modal when clicking outside
document.getElementById('reminderModal').addEventListener('click', (e) => {
    if (e.target.id === 'reminderModal') {
        dismissReminder();
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (document.getElementById('reminderModal').classList.contains('show')) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            // Find the acknowledge button and click it
            const ackButton = document.querySelector('.reminder-buttons .btn-primary');
            if (ackButton) ackButton.click();
        } else if (e.key === 'Escape') {
            e.preventDefault();
            dismissReminder();
        } else if (e.key === 's' || e.key === 'S') {
            e.preventDefault();
            // Find the snooze button and click it
            const snoozeButton = document.querySelector('.reminder-buttons .btn-secondary');
            if (snoozeButton) snoozeButton.click();
        }
    }
});

// Update settings
function updateSettings() {
    demoState.intervals.posture = parseInt(document.getElementById('postureInterval').value);
    demoState.intervals.eyeRest = parseInt(document.getElementById('eyeRestInterval').value);
    demoState.intervals.stretching = parseInt(document.getElementById('stretchingInterval').value);
    demoState.intervals.hydration = parseInt(document.getElementById('hydrationInterval').value);
    
    demoState.enabled.posture = document.getElementById('enablePosture').checked;
    demoState.enabled.eyeRest = document.getElementById('enableEyeRest').checked;
    demoState.enabled.stretching = document.getElementById('enableStretching').checked;
    demoState.enabled.hydration = document.getElementById('enableHydration').checked;

    updateDisplay();
    
    if (demoState.isRunning) {
        stopTimers();
        startTimers();
    }
}

// Start demo timers
function startTimers() {
    if (demoState.isRunning) return;
    
    demoState.isRunning = true;
    
    Object.keys(demoState.intervals).forEach(type => {
        if (demoState.enabled[type]) {
            // Use shorter intervals for demo (divide by 10)
            const intervalMs = (demoState.intervals[type] * 1000 * 60) / 10; // 10x faster for demo
            
            demoState.timers[type] = setInterval(() => {
                showReminder(type);
            }, intervalMs);
        }
    });
    
    showToast('Demo timers started! (10x speed for testing)');
    updateNextReminder();
}

// Stop demo timers
function stopTimers() {
    demoState.isRunning = false;
    
    Object.keys(demoState.timers).forEach(type => {
        if (demoState.timers[type]) {
            clearInterval(demoState.timers[type]);
            delete demoState.timers[type];
        }
    });
    
    showToast('Demo timers stopped');
    document.getElementById('nextReminderTime').textContent = 'Stopped';
    document.getElementById('nextReminderType').textContent = 'Click "Start Demo Timers" to begin';
}

// Reset statistics
function resetStats() {
    demoState.stats = {
        total: 0,
        posture: 0,
        eyeRest: 0,
        stretching: 0,
        hydration: 0,
        acknowledged: 0
    };
    updateStats();
    showToast('Statistics reset!');
}

// Update statistics display
function updateStats() {
    document.getElementById('totalReminders').textContent = demoState.stats.total;
    document.getElementById('postureCount').textContent = demoState.stats.posture;
    document.getElementById('eyeRestCount').textContent = demoState.stats.eyeRest;
    document.getElementById('stretchingCount').textContent = demoState.stats.stretching;
    document.getElementById('hydrationCount').textContent = demoState.stats.hydration;
    document.getElementById('acknowledgedCount').textContent = demoState.stats.acknowledged;
}

// Update display
function updateDisplay() {
    // Update countdown displays
    Object.keys(demoState.intervals).forEach(type => {
        const element = document.getElementById(`${type}Next`);
        const minutes = demoState.intervals[type];
        element.textContent = `${minutes}:00`;
        
        if (!demoState.enabled[type]) {
            element.textContent = 'Disabled';
            element.style.opacity = '0.5';
        } else {
            element.style.opacity = '1';
        }
    });
    
    updateNextReminder();
}

// Update next reminder display
function updateNextReminder() {
    if (!demoState.isRunning) {
        document.getElementById('nextReminderTime').textContent = 'Not running';
        document.getElementById('nextReminderType').textContent = 'Start timers to see next reminder';
        return;
    }
    
    // Find the shortest enabled interval
    let shortestInterval = Infinity;
    let nextType = '';
    
    Object.keys(demoState.intervals).forEach(type => {
        if (demoState.enabled[type] && demoState.intervals[type] < shortestInterval) {
            shortestInterval = demoState.intervals[type];
            nextType = type;
        }
    });
    
    if (shortestInterval !== Infinity) {
        const displayTime = Math.floor(shortestInterval / 10); // Adjust for demo speed
        document.getElementById('nextReminderTime').textContent = `~${displayTime} seconds`;
        document.getElementById('nextReminderType').textContent = `Next: ${reminderContent[nextType].title}`;
    } else {
        document.getElementById('nextReminderTime').textContent = 'No reminders';
        document.getElementById('nextReminderType').textContent = 'Enable at least one reminder type';
    }
}

// Theme toggle
function toggleTheme() {
    demoState.theme = demoState.theme === 'light' ? 'dark' : 'light';
    applyTheme();
    localStorage.setItem('demoTheme', demoState.theme);
}

// Apply theme
function applyTheme() {
    document.body.className = demoState.theme;
    const themeButton = document.querySelector('.theme-toggle');
    themeButton.textContent = demoState.theme === 'light' ? '🌙' : '☀️';
}

// Load theme
function loadTheme() {
    const savedTheme = localStorage.getItem('demoTheme');
    if (savedTheme) {
        demoState.theme = savedTheme;
    }
    applyTheme();
}

// Show toast notification
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Play notification sound (fallback to beep)
function playNotificationSound() {
    try {
        // Try to play a system beep or notification sound
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmAfBTuF3fLTjSEFIWyz5riKNwoZbLL8+6dOEQxHpN3srmaABA4=');
        audio.volume = 0.1;
        audio.play().catch(() => {
            // Fallback: visual notification if audio fails
            console.log('Audio notification failed, using visual feedback only');
        });
    } catch (error) {
        console.log('No audio support, using visual feedback only');
    }
}