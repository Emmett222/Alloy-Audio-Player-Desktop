use serde::Serialize;
use serde_json::{json, Value};
use lofty::prelude::*;
use walkdir::WalkDir;

/// One track to be put in the database, or used directly.
/// All are options in case the file is missing data.
#[derive(Serialize)]
struct Track {
    title: String,
    artist: String,
    album: String,
    year: String,
    length: String,
    path: String,
}

/// Reads one file and returns it as a Serde JSON.
pub fn read_file(file_path: String) -> Option<Value> {
    let file = lofty::read_from_path(&file_path).ok()?;
    let props = file.properties();
    let tags = file.primary_tag().or_else(|| file.first_tag());

    let track = Track {
        title: tags.and_then(|t| t.title()).as_deref().unwrap_or("Unknown").to_string(),
        artist: tags.and_then(|t| t.artist()).as_deref().unwrap_or("Unknown").to_string(),
        album: tags.and_then(|t| t.album()).as_deref().unwrap_or("Unknown").to_string(),
        year: tags
            .and_then(|t| t.date())
            .map(|d| d.to_string())
            .unwrap_or_else(|| "Unknown".to_string()),
        length: props.duration().as_secs().to_string(),
        path: file_path,
    };

    serde_json::to_value(&track).ok()
}


/// Walks through a folder structure and returns each audio file as a Serde JSON in a Vec.
/// Filters out files that are not audio files.
pub fn read_files(folder_path: String) -> Vec<Value> {
    let mut tracks: Vec<Value> = Vec::new();

    for entry in WalkDir::new(folder_path).into_iter().filter_map(|e| e.ok()) {
        let path = entry.path();

        if path.is_file() {
            if let Some(ext) = path.extension().and_then(|e| e.to_str()) {
                match ext.to_lowercase().as_str() {
                    "aac" | "aiff" | "aif" | "aifc" | "ape" | "dff" | "dsf" | "flac" | "mp3"
                    | "mp4" | "m4a" | "m4b" | "m4p" | "m4r" | "m4v" | "3gp" | "mpc" | "mp+"
                    | "mpp" | "opus" | "ogg" | "oga" | "spx" | "wav" | "wave" | "wv" => {
                        if let Some(path_str) = path.to_str() {
                            if let Some(track) = read_file(path_str.to_string()) {
                                tracks.push(track);
                            }
                        }
                    }
                    _ => {}
                }
            }
        }
    }
    tracks
}
