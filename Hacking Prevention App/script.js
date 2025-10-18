let isMonitoring = false;
const monitoringStatus = document.getElementById("monitoring-status");
const logList = document.getElementById("log-list");
const startBtn = document.getElementById("start-monitoring");
const stopBtn = document.getElementById("stop-monitoring");

// Mock functions to simulate monitoring
function monitorDevice() {
    if (!isMonitoring) return;

    const logItem = document.createElement("li");

    logItem.textContent = `Activity detected: ${new Date().toLocaleTimeString()}`;
    logList.appendChild(logItem);

    // Mock detection of a simple threat
    const randomThreat = Math.random() > 0.8;
    if (randomThreat) {
        alert("Potential threat detected! Please check your system.");
    }

    setTimeout(monitorDevice, 2000);
}

startBtn.addEventListener("click", () => {
    if (isMonitoring) return;
    isMonitoring = true;
    monitoringStatus.textContent = "Active";
    monitorDevice();
});

stopBtn.addEventListener("click", () => {
    isMonitoring = false;
    monitoringStatus.textContent = "Inactive";
});
