const { app, BrowserWindow, shell } = require("electron");

const APP_URL = "https://www.digisolvnet.com/dashboard";

function createWindow() {
  const win = new BrowserWindow({
    width: 1360,
    height: 860,
    minWidth: 1024,
    minHeight: 700,
    title: "DIGISOLVNET — WhatsApp CRM",
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  win.loadURL(APP_URL);

  // Open external links (wa.me, Razorpay, Meta, etc.) in the default browser
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (!url.startsWith("https://www.digisolvnet.com")) {
      shell.openExternal(url);
      return { action: "deny" };
    }
    return { action: "allow" };
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
