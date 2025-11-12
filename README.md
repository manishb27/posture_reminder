# Posture Reminder Chrome Extension 🧍‍♂️

A simple and effective Chrome extension that helps you maintain good posture by sending gentle reminders every 20 minutes with a pleasant animation and sound.

## 📋 Features

### 🎯 **Core Reminders**
- **Posture Reminders**: Customizable alerts to sit up straight and relax shoulders
- **Eye Rest Reminders**: 20-20-20 rule reminders to look away from screen
- **Stretching Reminders**: Prompts to stand up and move your body
- **Hydration Reminders**: Gentle nudges to drink water throughout the day

### ⚙️ **Smart Features**
- **Activity Detection**: Automatically pauses reminders when you're inactive
- **Customizable Intervals**: Set different intervals for each reminder type (5-240 minutes)
- **Pause Functionality**: Temporarily pause all reminders for 1 hour
- **Snooze Option**: Delay reminders by 5 minutes when needed
- **Theme Support**: Light and dark themes for all interfaces

### 📊 **Statistics & Tracking**
- **Daily Statistics**: Track total reminders, completed actions, and break types
- **Performance Metrics**: Monitor acknowledged vs dismissed reminders
- **Visual Dashboard**: Clean statistics display in popup and settings

### 🔔 **Notification Options**
- **Popup Windows**: Beautiful animated reminder windows with unique styling per type
- **Browser Notifications**: Optional system notifications for less intrusive alerts
- **Audio Alerts**: Custom sounds for different reminder types (when available)

### 🎨 **User Interface**
- **Modern Design**: Clean, gradient-based UI with smooth animations
- **Responsive Settings**: Comprehensive options page with real-time preview
- **Intuitive Popup**: Quick stats, controls, and one-click reminder tests
- **Keyboard Shortcuts**: Enter to acknowledge, Escape to close, S to snooze

## 🚀 Installation

1. Download or clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (toggle in the top right)
4. Click "Load unpacked" and select the `postureReminder` folder
5. The extension will be installed and active immediately

## 📁 Project Structure

```
postureReminder/
├── manifest.json       # Extension configuration and permissions
├── background.js       # Service worker for alarms, settings, and statistics
├── popup.html         # Extension popup with stats and controls
├── popup.js           # Popup functionality and data management
├── reminder.html      # Multi-type reminder popup with themes
├── reminder.js        # Reminder logic, snooze, and user interactions
├── options.html       # Settings page with comprehensive controls
├── options.js         # Settings management and theme handling
├── icon.png           # Extension icon (placeholder needed)
└── README.md          # This documentation
```

## 🛠️ How It Works

1. **Initialization**: Extension loads user settings and creates appropriate alarms for each enabled reminder type
2. **Activity Monitoring**: Background service tracks tab activity to detect when user is active/inactive
3. **Smart Triggering**: Alarms check for pause status and activity levels before showing reminders
4. **Multi-Type Reminders**: Different reminder types show unique content, animations, and styling
5. **User Interactions**: Users can acknowledge, snooze, or dismiss reminders with visual feedback
6. **Statistics Tracking**: All interactions are logged for performance insights and user feedback
7. **Settings Sync**: User preferences are synchronized across browser instances using Chrome storage
8. **Theme Management**: Real-time theme switching affects all extension interfaces

## 🎨 Current Styling

- **Colors**: Blue gradient background (#d9faff to #b6e2ff)
- **Animation**: Bouncing person icon with fade-in effect
- **Typography**: Clean sans-serif font with blue text (#0077b6)
- **Size**: 300x200px popup window

## 🔧 Configuration

### ⚙️ **Settings Page Access**
- Right-click extension icon → "Options"
- Or click "Open Settings" in the extension popup
- All settings auto-save and sync across browser instances

### 🎛️ **Available Settings**
- **Reminder Intervals**: 5-240 minutes for each reminder type
- **Enabled Breaks**: Toggle individual reminder types on/off
- **Notification Style**: Choose between popups or browser notifications
- **Theme**: Light or dark theme for all interfaces
- **Activity Detection**: Enable/disable smart pause during inactivity
- **Inactivity Threshold**: 1-30 minutes before pausing reminders

### 🎨 **Customization Options**
- **Themes**: Automatic dark/light theme switching
- **Reminder Content**: Each type has unique messages and tips
- **Animation Styles**: Different animations for each reminder type
- **Statistics Reset**: Option to reset all tracked statistics

## 📋 Optional Assets

The extension can use these optional files for enhanced experience:
- **`icon.png`** - Extension icon (128x128px recommended)
- **Audio Files**: `posture.mp3`, `eye-rest.mp3`, `stretching.mp3`, `hydration.mp3`
- **Custom Sounds**: Users can replace audio files with their own gentle reminder sounds

*Note: The extension works fully without these files - they're enhancements only.*

## 🚀 Potential Enhancements

### Easy Improvements
1. **Add Extension Icon**: Create and add `icon.png` in multiple sizes
2. **Add Audio File**: Include a gentle `tune.mp3` reminder sound
3. **Settings Page**: Allow users to customize reminder intervals
4. **Snooze Feature**: Add a snooze button for 5-10 minutes
5. **Different Reminder Messages**: Rotate between various posture tips

### Advanced Features
1. **Smart Timing**: Skip reminders during inactive periods
2. **Activity Detection**: Use tab activity to determine if user is active
3. **Posture Tips**: Show different posture improvement tips
4. **Statistics**: Track reminder frequency and user response
5. **Break Types**: Add different types of breaks (posture, eye rest, stretching)
6. **Customizable Sounds**: Multiple sound options or upload custom sounds
7. **Do Not Disturb**: Integration with calendar or focus modes
8. **Progress Tracking**: Gamification with streaks and achievements

### UI/UX Improvements
1. **Dark/Light Theme**: Theme switching capability
2. **Animation Options**: Different animation styles
3. **Size Options**: Customizable popup dimensions
4. **Notification Alternatives**: Browser notifications instead of popups
5. **Multiple Languages**: Internationalization support

### Technical Enhancements
1. **Settings Storage**: Use Chrome storage API for user preferences
2. **Background Sync**: Better handling of extension updates
3. **Error Handling**: Robust error handling and fallbacks
4. **Performance**: Optimize for minimal resource usage
5. **Accessibility**: Screen reader support and keyboard navigation

## 🎯 Target Users

- **Office Workers**: People who spend long hours at a desk
- **Students**: Those studying for extended periods
- **Remote Workers**: Home-based workers who may forget about posture
- **Health-Conscious Users**: Anyone looking to improve their physical wellbeing

## 📝 Usage Tips

1. Install the extension and let it run in the background
2. When the reminder appears, take a moment to:
   - Sit up straight
   - Relax your shoulders
   - Check your monitor height
   - Take a deep breath
3. Use the test button to see how the reminder looks
4. Customize the timing based on your work schedule

## 🤝 Contributing

To contribute to this project:
1. Fork the repository
2. Make your improvements
3. Test the extension thoroughly
4. Submit a pull request with a clear description

## 📄 License

This project is open source. Feel free to use, modify, and distribute as needed.

---

*Remember: Good posture is a habit that develops over time. This extension is just a gentle nudge to help you stay mindful! 😊*