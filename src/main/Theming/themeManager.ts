/**
 * Manages the themes. Creates the themes folder if it does not exist and populates
 * it with the default theme.
 * 
 * @author Emmett Grebe
 * @version 12-21-2026
 */
import { app, BrowserWindow, ipcMain } from 'electron'
import fs, { watch } from 'node:fs';
import { constants, copyFile } from 'node:fs/promises';
import path from 'node:path';

let currentCssKey: string | null = null;
const window = BrowserWindow.getFocusedWindow();

function themeStartup() {
    let userDataPath: string;
    try { // If user somehow has no user data folder.
        userDataPath = app.getPath('userData');
    } catch (error) {
        throw new Error("UserFile cannot be found on device.", { cause: error });
    }

    // File and folder names
    const appFolderStr: string = "alloy-audio-player-desktop";
    const themesFolderStr: string = "themes";
    const appFolderPath = path.join(userDataPath, appFolderStr, themesFolderStr);
    const defaultThemeStr: string = "AlloyTheme.css";
    const fullStr: string = path.join(appFolderPath, defaultThemeStr);


    try { // If app folder already exists
        const defaultStyle: string = fs.readFileSync(path.join(appFolderPath, defaultThemeStr), 'utf8');
        try { // If the style file does exist.
            applyCSS(defaultStyle);
        } catch (error) { // If the style file does not exist.
            copyFile(path.join(".", defaultThemeStr), path.join(appFolderPath, defaultThemeStr), constants.COPYFILE_EXCL).then((_) => applyCSS(fullStr));
            applyCSS(fullStr);
        }
    } catch (error) { // If app folder doesn't exist.
        fs.mkdirSync(path.join(appFolderStr, themesFolderStr));
        copyFile(path.join(".", defaultThemeStr), fullStr, constants.COPYFILE_EXCL).then((_) => applyCSS(fullStr));
        applyCSS(fullStr);
    }

    // Make the watcher to keep an eye ons the style file and update when it changes.
    const watcher = watch(fullStr);
    watcher.on('change', (_eventType, _filename) => {
        applyCSS(fullStr);
    })
}

function applyCSS(rules: string) {
    window?.webContents.insertCSS(rules).then((resultKey) => currentCssKey = resultKey);
}