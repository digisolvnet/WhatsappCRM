const { app, BrowserWindow, ipcMain, shell } = require("electron");
const fs = require("fs");
const path = require("path");

const APP_URL = "https://www.digisolvnet.com/dashboard";
const LICENSE_FILE = path.join(app.getPath("userData"), "license.json");

let mainWin = null;

function isActivated() {
  try {
    if (fs.existsSync(LICENSE_FILE)) {
      const data = JSON.parse(fs.readFileSync(LICENSE_FILE, "utf8"));
      return Boolean(data && data.license_key);
    }
  } catch {}
  return false;
}

function createWindow() {
  mainWin = new BrowserWindow({
    width: 1360,
    height: 860,
    minWidth: 1024,
    minHeight: 700,
    title: "DIGISOLVNET — WhatsApp CRM",
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  if (isActivated()) {
    mainWin.loadURL(APP_URL);
  } else {
    mainWin.loadFile(path.join(__dirname, "license.html"));
  }

  mainWin.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("http") && !url.startsWith("https://www.digisolvnet.com")) {
      shell.openExternal(url);
      return { action: "deny" };
    }
    return { action: "allow" };
  });
}

ipcMain.on("license-activated", (_event, payload) => {
  try {
    fs.writeFileSync(
      LICENSE_FILE,
      JSON.stringify({ license_key: payload.license_key, activated_at: new Date().toISOString() }),
      "utf8"
    );
  } catch {}
  if (mainWin) {
    mainWin.loadURL(APP_URL);
  }
});

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
