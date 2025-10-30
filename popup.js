document.getElementById("test").addEventListener("click", () => {
  chrome.windows.create({
    url: "reminder.html",
    type: "popup",
    width: 300,
    height: 200
  });
});
