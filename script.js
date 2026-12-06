const appWindow = document.getElementById("app-window");
const windowTitle = document.getElementById("window-title");
const windowContent = document.getElementById("window-content");
const startMenu = document.getElementById("start-menu");

// OPEN APPLICATION
function openApp(app) {
    startMenu.classList.add("hidden");
    appWindow.classList.remove("hidden");

    if (app === "computer") {
        windowTitle.textContent = "My Computer";
        windowContent.innerHTML = `
            <h2>💻 NOVA COMPUTER</h2>
            <p>Welcome to your computer.</p>
            <p>System: NOVA DESKTOP OS</p>
            <p>Version: 1.0</p>
        `;
    }

    if (app === "files") {
        windowTitle.textContent = "File Manager";
        windowContent.innerHTML = `
            <h2>📁 File Manager</h2>
            <p>Documents</p>
            <p>Downloads</p>
            <p>Pictures</p>
            <p>Music</p>
        `;
    }

    if (app === "settings") {
        windowTitle.textContent = "Settings";
        windowContent.innerHTML = `
            <h2>⚙️ Settings</h2>
            <p>NOVA System Settings</p>
            <p>Theme: Dark Blue</p>
            <p>Version: 1.0</p>
        `;
    }
}

// CLOSE WINDOW
function closeApp() {
    appWindow.classList.add("hidden");
    appWindow.classList.remove("minimized", "maximized");
}

// MINIMIZE WINDOW
function minimizeApp() {
    appWindow.classList.add("minimized");
    appWindow.classList.remove("maximized");
}

// MAXIMIZE WINDOW
function maximizeApp() {
    appWindow.classList.toggle("maximized");
    appWindow.classList.remove("minimized");
}

// START MENU
function toggleStart() {
    startMenu.classList.toggle("hidden");
}

// DIGITAL CLOCK
function updateClock() {
    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit"
        });
}

updateClock();
setInterval(updateClock, 1000);

console.log("NOVA DESKTOP OS is running!");
