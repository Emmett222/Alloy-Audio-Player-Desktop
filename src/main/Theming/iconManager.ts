/**
 * Manages the icons. Creates the icons folder if it does not exist and populates
 * it with the default icons.
 * 
 * @author Emmett Grebe
 * @version 12-25-2026
 */
import { app, BrowserWindow, ipcMain } from 'electron'
import { watch } from 'node:fs';
import { constants, copyFile, mkdir, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

/**
 * Startup theme applying. Finds the theme file, creates it if missing, then applies it.
 * Also makes a watcher to keep an eye on the theme file. If the watcher sees a changed,
 * it changes the theme without having to restart the application.
 * 
 * @param mainWindow The main window of the program.
 */
export async function iconStartup(mainWindow: BrowserWindow) {
    let userDataPath: string;
    try { // If user somehow has no user data folder.
        userDataPath = app.getPath('userData');
    } catch (error) {
        throw new Error("UserFile cannot be found on device.", { cause: error });
    }

    // File and folder names
    const iconsFolderPath = path.join(userDataPath, 'icons');
    const defaultIconsSourcePath = app.isPackaged ? path.join(process.resourcesPath) : path.join(app.getAppPath(), 'resources', 'icons');

    await mkdir(iconsFolderPath, { recursive: true }); // Does nothing if it already exists.
    const entries = await readdir(defaultIconsSourcePath, { withFileTypes: true });
    entries.forEach(async (icon) => { // Put all the default icon images in the icons folder.
        try {
            const iconPath = path.join(defaultIconsSourcePath, icon.name);
            await copyFile(iconPath, iconsFolderPath, constants.COPYFILE_EXCL); // COPYFILE_EXCL makes it so that it doesn't overwrite if its already there.
        } catch (error) {
            if ((error as NodeJS.ErrnoException).code !== 'EEXIST') { // Does nothing if the file already exists.
                throw error;
            }
        }
    })




    // Make the watcher to keep an eye ons the icons files and update when any of them changes.
    let debounceTimer: ReturnType<typeof setTimeout> | null = null
    const watcher = watch(iconsFolderPath);
    watcher.once('change', (_eventType, _filename) => {
        // ~Keep in mind the OS will fire 3 change events from a single save.~
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            debounceTimer = null;
            mainWindow.webContents.send('icons:updated', readIcons())
        }, 100);

    })
    mainWindow.on('close', () => {
        watcher.close();
        if (debounceTimer) clearTimeout(debounceTimer);
    });
}

/**
 * Reads the icons from the program's icons folder and sends them to React via IPC.
 * Sends through IPC because Chromium does not like reading raw file:// sources on a
 * packaged program.
 * 
 * @returns A record of the filename, and the file as a buffer.
 */
export async function readIcons(): Promise<Record<string, string>> {
    const userDataPath = app.getPath('userData'); // Okay to not use a try catch here since this function comes after it originally.
    const iconsFolderPath = path.join(userDataPath, 'icons');
    const entries = await readdir(iconsFolderPath, { withFileTypes: true });
    const iconsObject: Record<string, string> = {};

    entries.forEach(async (icon) => {
        iconsObject[icon.name] = (await readFile(path.join(iconsFolderPath, icon.name))).toString('base64') // No utf-8 so it reads as a buffer. Wont go through otherwise.
    })

    return iconsObject;
}