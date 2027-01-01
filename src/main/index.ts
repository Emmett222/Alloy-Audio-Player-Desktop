import { app, shell, BrowserWindow, ipcMain, ipcRenderer } from 'electron'
import path, { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import { themeStartup } from './Theming/themeManager'
import { iconStartup, readIcons } from './Theming/iconManager'
import { addManyTracks, addOneTrack } from './db/tracksDB'

function createWindow(): void {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 670,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  mainWindow.webContents.on('did-finish-load', () => {
    themeStartup(mainWindow).catch(console.error);
    iconStartup().catch(console.error);
  })

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  ipcMain.handle('icons:get', async () => {
    return await readIcons();
  });

  // Mostly used in using the player to play one song from a file explorer.
  ipcMain.handle('rust:parseFile', async (_event, filePath: string) => {

  })

  // Event does nothing. Just there to make IPC happy.
  ipcMain.handle('db:addOneTrack', async (_event, filePath: string) => {
    // Different on Windows
    const rustExec = process.platform === 'win32' ? 'sidecar-scraper.exe' : 'sidecar-scraper'
    // Dev vs Packaged
    const rustPath = app.isPackaged
      ? path.join(process.resourcesPath, 'bin', rustExec)
      : path.join(app.getAppPath(), 'sidecar-scraper', 'target', 'release', rustExec)

    // Run the Rust
    const { stdout } = await execFileAsync(rustPath, ['single', filePath], {
      maxBuffer: 1024 * 1024 * 50
    })

    const track = JSON.parse(stdout)
    addOneTrack(track)
  })

  // Event does nothing. Just there to make IPC happy.
  ipcMain.handle('db:addManyTracks', async (_event, folderPath: string) => {
    // Different on Windows
    const rustExec = process.platform === 'win32' ? 'sidecar-scraper.exe' : 'sidecar-scraper'
    // Dev vs Packaged
    const rustPath = app.isPackaged
      ? path.join(process.resourcesPath, 'bin', rustExec)
      : path.join(app.getAppPath(), 'sidecar-scraper', 'target', 'release', rustExec)

    // Run the Rust
    const { stdout } = await execFileAsync(rustPath, ['folder', folderPath], {
      maxBuffer: 1024 * 1024 * 50
    })

    const tracks = JSON.parse(stdout)
    addManyTracks(tracks)
  })

  createWindow()

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})


function execFileAsync(binPath: any, arg1: any[], arg2: { maxBuffer: number }): { stdout: any } | PromiseLike<{ stdout: any }> {
  throw new Error('Function not implemented.')
}
// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.