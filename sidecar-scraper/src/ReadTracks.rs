use serde::Serialize;
use serde_json::{json, Value};
use lofty::prelude::*;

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
pub fn read_file(file_path: String) -> Value {
    let file = lofty::read_from_path(&file_path).expect("Failed to read audio file");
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
        path: file_path
    };

    serde_json::to_value(&track).unwrap()
}