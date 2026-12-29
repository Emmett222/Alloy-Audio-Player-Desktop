use std::env;
mod ReadTracks;

fn main() {
    let args: Vec<String> = env::args().collect();
    let file = &args[1];
    println!("{}", ReadTracks::read_file(file.to_string()));
}
