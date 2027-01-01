import { StatementResultingChanges } from "node:sqlite";
import { db } from "./dbMain";

export type TrackFilter = {
    title?: string;
    artist?: string;
    album?: string;

    year?: number
    minYear?: number;
    maxYear?: number;

    length?: number;
    minLength?: number;
    maxLength?: number;

    views?: number;
    minViews?: number;
    maxViews?: number;
}

export type TrackForm = {
    title: string;
    artist?: string;
    album?: string;
    year?: number;
    length: number;
    path: string;
}

export function addOneTrack(trackInfo: TrackForm): StatementResultingChanges {
    // Ignore files that have already been added.
    const oneTrackAddQuery = `
        INSERT OR IGNORE INTO tracks (title, artist, album, year, length, path)
        VALUES (?, ?, ?, ?, ?, ?)
    `

    const statement = db.prepare(oneTrackAddQuery);
    return statement.run(trackInfo);
}

export function addManyTracks(trackInfos: TrackForm[]): void {
    trackInfos.forEach((track) => addOneTrack(track))
}

/**
 * Uses SQLite transaction's ROLLBACK to undo a bulk add.
 */
export function undoAddMany(): void {

}

export function getOneTrack(trackID: number): TrackForm {

}

export function getAllTracks(): Record<string, any>[] {
    
}

export function getTracksByInfo(info: TrackForm): Record<string, any>[] {

}