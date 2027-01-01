import { app } from 'electron';
import { DatabaseSync } from 'node:sqlite';
import path from 'path';

/**
 * Main DB logic file for connections to the DB. 
 * Seperate functionality in other files.
 * 
 * @author Emmett Grebe
 * @version 12-31-2026
 */

const dbPath = path.join(app.getPath('userData'), 'database', 'alloy-database.db')
export const db = new DatabaseSync(dbPath);

/**
 * Runs on app startup to fill out the database with the tables.
 */
export function setupDB(): void {
    const makeTracksTable = `
    CREATE TABLE IF NOT EXISTS tracks (
        id INT PRIMARY KEY AUTOINCREMENT,
        title VARCHAR(100) NOT NULL,
        artist VARCHAR(50) NOT NULL DEFAULT 'Unknown Artist',
        album VARCHAR(50) NOT NULL DEFAULT 'Unknown Album',
        year NUMERIC(4, 0) NOT NULL DEFAULT 'Unknown Year',
        length INT,
        path VARCHAR UNIQUE NOT NULL,
        
        views INT NOT NULL DEFAULT 0
    )
    `;

    // Unique track id plus tag string so the same tag isnt put twice on a song.
    const makeTagsTable = `
    CREATE TABLE IF NOT EXISTS tags (
        id INT PRIMARY KEY AUTOINCREMENT,
        track_id INT NOT NULL,
        tag_string VARCHAR(100) NOT NULL,

        UNIQUE(track_id, tag_string)
    )
    `;
}