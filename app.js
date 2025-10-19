// Update time in milliseconds
const timeElement = document.getElementById("currentTime");

function updateTime() {
  timeElement.textContent = Date.now();
}

// Run immediately and update every second
updateTime();
setInterval(updateTime, 1000);
