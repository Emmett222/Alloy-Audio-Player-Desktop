/**
 * Manages the themes. Creates the themes folder if it does not exist and populates
 * it with the default theme.
 * 
 * @author Emmett Grebe
 * @version 12-23-2026
 */
import { app, BrowserWindow } from 'electron'
import { watch } from 'node:fs';
import { constants, copyFile, mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';

let currentCssKey: string | null = null;

/**
 * Startup theme applying. Finds the theme file, creates it if missing, then applies it.
 * Also makes a watcher to keep an eye on the theme file. If the watcher sees a changed,
 * it changes the theme without having to restart the application.
 * 
 * @param mainWindow The main window of the program.
 */
export async function themeStartup(mainWindow: BrowserWindow) {
    let userDataPath: string;
    try { // If user somehow has no user data folder.
        userDataPath = app.getPath('userData');
    } catch (error) {
        throw new Error("UserFile cannot be found on device.", { cause: error });
    }

    // File and folder names
    const themesFolderPath = path.join(userDataPath, 'themes');
    const themeFilePath = path.join(themesFolderPath, 'AlloyTheme.css');
    const defaultSourcePath = app.isPackaged ? path.join(process.resourcesPath, 'AlloyTheme.css') : path.join(app.getAppPath(), 'resources', 'AlloyTheme.css');

    await mkdir(themesFolderPath, { recursive: true }); // Does nothing if it already exists.

    try {
        await copyFile(defaultSourcePath, themeFilePath, constants.COPYFILE_EXCL); // COPYFILE_EXCL makes it so that it doesn't overwrite if its already there.
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== 'EEXIST') { // Does nothing if the file already exists.
            throw error;
        }
    }

    await applyCSS(themeFilePath, mainWindow);


    // Make the watcher to keep an eye ons the style file and update when it changes.
    let debounceTimer: ReturnType<typeof setTimeout> | null = null
    const watcher = watch(themesFolderPath);
    watcher.once('change', (_eventType, filename) => {
        // ~Keep in mind the OS will fire 3 change events from a single save.~
        if (filename === 'AlloyTheme.css') { // Editors use atomic saves so this avoids a crash.
            if (debounceTimer) clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                debounceTimer = null;
                applyCSS(themeFilePath, mainWindow);
            }, 100);
        }
    })
    mainWindow.on('close', () => {
        watcher.close();
        if (debounceTimer) clearTimeout(debounceTimer);
    });
}

/**s
 * Changes the CSS of the main window.
 * 
 * @param filepath Filepath to the CSS file.
 * @param mainWindow The main window.
 */
async function applyCSS(filepath: string, mainWindow: BrowserWindow) {
    if (currentCssKey) await mainWindow.webContents.removeInsertedCSS(currentCssKey);
    const rules = await readFile(filepath, 'utf8');
    currentCssKey = await mainWindow?.webContents.insertCSS(rules);
}