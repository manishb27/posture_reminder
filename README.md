# Posture Reminder Chrome Extension 🧍‍♂️

A simple and effective Chrome extension that helps you maintain good posture by sending gentle reminders every 20 minutes with a pleasant animation and sound.

## 📋 Features

- **Automatic Reminders**: Displays a posture reminder popup every 20 minutes
- **Beautiful Animation**: Smooth fade-in and bouncing animation to catch attention gently
- **Pleasant Visual Design**: Gradient background with a friendly posture icon
- **Audio Alert**: Plays a gentle tune (tune.mp3) when the reminder appears
- **Auto-Close**: Reminder popup automatically closes after 8 seconds
- **Test Function**: Manual test button in the extension popup for immediate testing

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
├── background.js       # Service worker for alarm management
├── popup.html         # Extension popup interface
├── popup.js           # Popup functionality with test button
├── reminder.html      # Reminder popup with animation and styling
├── reminder.js        # Auto-close functionality for reminder
└── README.md          # This file
```

## 🛠️ How It Works

1. **Background Service**: `background.js` creates a recurring alarm every 20 minutes
2. **Alarm Handler**: When the alarm triggers, it opens a styled popup window
3. **Reminder Display**: `reminder.html` shows an animated reminder with sound
4. **Auto-Close**: The reminder automatically closes after 8 seconds
5. **Manual Test**: Users can test the reminder using the extension popup button

## 🎨 Current Styling

- **Colors**: Blue gradient background (#d9faff to #b6e2ff)
- **Animation**: Bouncing person icon with fade-in effect
- **Typography**: Clean sans-serif font with blue text (#0077b6)
- **Size**: 300x200px popup window

## 🔧 Configuration

You can customize the extension by modifying these values:

- **Reminder Interval**: Change `periodInMinutes: 20` in `background.js`
- **Auto-close Time**: Modify `8000` (8 seconds) in `reminder.js`
- **Window Size**: Adjust `width: 300, height: 200` in `background.js` and `popup.js`
- **Colors & Styling**: Edit CSS in `reminder.html`

## 📋 Missing Files

The extension references some files that aren't currently present:
- `icon.png` - Extension icon (16px, 48px, 128px versions needed)
- `tune.mp3` - Audio file for the reminder sound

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