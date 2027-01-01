import { useIcons } from './components/IconContext'
import AddMusic from './addMusic/addMusic'
import Player from './Player/Player'
import MixerTray from './Trays/MixerTray'
import QueueTray from './Trays/QueueTray'
import ShuffleTray from './Trays/ShuffleTray'
import VolumeTray from './Trays/VolumeTray'
import { useState } from 'react'

function SwitchScreen({screen}) {
    switch (screen) {
      case 'AddMusic':
        return <AddMusic />
      case 'AllMusic' :
        return <p>temp</p>
    }
  }

function App(): React.JSX.Element {
  const [currentScreen, setCurrentScreen] = useState("AllMusic");

  const icons = useIcons()

  function handleAddMusic() {
    setCurrentScreen("AddMusic");
  }

  function handleAllMusic() {
    setCurrentScreen("AllMusic");
  }

  return (
    <div id="all">
      <div className="navBar">
        <p id="addMusicBtn" className="navButton" onClick={handleAddMusic}>
          Add Music
        </p>
        <p id="searchBtn" className="navButton" onClick={handleAllMusic}>
          All Music
        </p>
        <p id="yourPlaylistsBtn" className="navButton">
          Your Playlists
        </p>
        <p id="dynamicPlaylistsBtn" className="navButton">
          Dynamic Playlists
        </p>
        <p id="dynamicRadioBtn" className="navButton">
          Dynamic Radio
        </p>
        <p id="categorizeBtn" className="navButton">
          Categorize
        </p>
        <p id="whiteNoiseBtn" className="navButton">
          White Noise
        </p>
        <p id="settingsBtn" className="navButton">
          Settings
        </p>
      </div>
      <div id="mainAndPlayerContainer">
        <div id="mainContainer" className="container">
          <SwitchScreen screen={currentScreen}/>
        </div>
        <div id="tabContainer">
          <VolumeTray />
          <MixerTray />
          <ShuffleTray />
          <QueueTray />
        </div>
        <Player />
      </div>
    </div>
  )
}

export default App
