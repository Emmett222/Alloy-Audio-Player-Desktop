function Player(): React.JSX.Element {
    return (
        <div id="playerContainer" className="container">
            <div id="scrollbarContainer">
                ---------------
            </div>
            <div id="bottomButtonsContainer">
                <button id="fastRewindBtn" className="playerBtn"><img alt="Fast Rewind"></img></button>
                <button id="rewind30Btn" className="playerBtn"><img alt="Rewind 30s"></img></button>
                <button id="rewind5Btn" className="playerBtn"><img alt="Rewind 5s"></img></button>
                <button id="playPauseBtn" className="playerBtn"><img alt="Play/Pause"></img></button>
                <button id="forward5Btn" className="playerBtn"><img alt="Forward 5s"></img></button>
                <button id="forward30Btn" className="playerBtn"><img alt="Forward 30s"></img></button>
                <button id="fastForwardBtn" className="playerBtn"><img alt="Fast Forward"></img></button>
            </div>
        </div>
    )
}

export default Player;