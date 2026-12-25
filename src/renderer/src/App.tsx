import Player from "./player/player"

function App(): React.JSX.Element {
  return (
    <div id="all">
      <div className='navBar'>
        <p id="addMusicBtn" className="navButton">Add Music</p>
        <p id="yourPlaylistsBtn" className='navButton'>Your Playlists</p>
        <p id="dynamicPlaylistsBtn" className='navButton'>Dynamic Playlists</p>
        <p id="categorizeBtn" className='navButton'>Categorize</p>
        <p id="searchBtn" className='navButton'>Search</p>
        <p id="whiteNoiseBtn" className='navButton'>White Noise</p>
        <p id="settingsBtn" className='navButton'>Settings</p>
      </div>
      <div id="mainAndPlayerContainer">
        <div id='mainContainer' className="container">
      </div>
      <Player />
      </div>
    </div>
  )
}

export default App
