use std::env;
mod ReadTracks;

fn main() {
    let args: Vec<String> = env::args().collect();
    if args.len() < 3 {
        eprintln!("Usage: sidecar-scraper <single|folder> <path>");
        std::process::exit(1);
    }

    let option = &args[1];
    let file = &args[2];

    if option == "single" {
        if let Some(track) = ReadTracks::read_file(file.to_string()) {
            println!("{}", track);
        }
    } else if option == "folder" {
        let files = ReadTracks::read_files(file.to_string());
        println!("{}", serde_json::to_string(&files).unwrap());
    }
}

