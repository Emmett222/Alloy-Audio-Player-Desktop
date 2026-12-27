/**
 * Manages the icons. Creates the icons folder if it does not exist and populates
 * it with the default icons.
 * 
 * @author Emmett Grebe
 * @version 12-27-2026
 */
import { app } from 'electron'
import { constants, copyFile, mkdir, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

/**
 * Startup theme applying. Finds the theme file, creates it if missing, then applies it.
 * Also makes a watcher to keep an eye on the theme file. If the watcher sees a changed,
 * it changes the theme without having to restart the application.
 * 
 * @param mainWindow The main window of the program.
 */
export async function iconStartup() {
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
    // Put all the default icon images in the icons folder.
    for (const icon of entries) { // For loop instead of forEach so it waits for every await.
        if (!icon.isFile()) continue; // Just in case a folder is added to the directory.
        try {
            const iconPath = path.join(defaultIconsSourcePath, icon.name);
            await copyFile(iconPath, path.join(iconsFolderPath, icon.name), constants.COPYFILE_EXCL); // COPYFILE_EXCL makes it so that it doesn't overwrite if its already there.
        } catch (error) {
            if ((error as NodeJS.ErrnoException).code !== 'EEXIST') { // Does nothing if the file already exists.
                throw error;
            }
        }
    }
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

    for (const icon of entries) { // For loop instead of forEach so it waits for every await.
        if (!icon.isFile()) continue; // Just in case a folder is added to the directory.
        iconsObject[icon.name] = "data:image/png;base64," + (await readFile(path.join(iconsFolderPath, icon.name))).toString('base64') // No utf-8 so it reads as a buffer. Wont go through otherwise.
    }

    return iconsObject;
}