chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create("postureReminder", { periodInMinutes: 20 });
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "postureReminder") {
    chrome.windows.create({
      url: "reminder.html",
      type: "popup",
      width: 300,
      height: 200
    });
  }
});
