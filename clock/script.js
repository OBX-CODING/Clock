function updateClock() {
    const timeElement = document.getElementById("time");
    const dateElement = document.getElementById("date");
  
    const now = new Date();
  
    // Format time
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
  
    // Format date
    const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    const date = now.toLocaleDateString(undefined, options);
  
    timeElement.textContent = `${hours}:${minutes}:${seconds}`;
    dateElement.textContent = date;
  }
  
  // Update clock every second
  setInterval(updateClock, 1000);
  
  // Initialize the clock
  updateClock();
  