import { useIcons } from '@renderer/components/IconContext'
import { useState } from 'react'

function Player(): React.JSX.Element {
  const icons = useIcons()

  const [isPlaying, setIsPlaying] = useState(false)
  const [progressPercent, setProgressPercent] = useState(0)

  function handlePause() {
    setIsPlaying((prev) => !prev)
  }

  return (
    <div id="playerContainer" className="container">
      <div id="seekBarContainer">
        <input
          id="seekBar"
          type="range"
          value={progressPercent}
          onChange={(e) => setProgressPercent(Number(e.target.value))}
          style={{ '--progress': `${progressPercent}%` } as React.CSSProperties}
        />
      </div>
      <div id="bottomButtonsContainer">
        <button id="fastRewindBtn" className="playerBtn darkenOnClick glowOnHover">
          <img
            id="fastRewindBtnImage"
            className="playerBtnImage"
            alt="Fast Rewind"
            src={icons['skip_previous.png']}
          ></img>
        </button>
        <button id="rewind30Btn" className="playerBtn darkenOnClick glowOnHover">
          <img
            id="rewind30BtnImage"
            className="playerBtnImage"
            alt="Rewind 30s"
            src={icons['rewind_30.png']}
          ></img>
        </button>
        <button id="rewind5Btn" className="playerBtn darkenOnClick glowOnHover">
          <img
            id="rewind5BtnImage"
            className="playerBtnImage"
            alt="Rewind 5s"
            src={icons['rewind_5.png']}
          ></img>
        </button>
        <button id="playPauseBtn" className="playerBtn darkenOnClick glowOnHover" onClick={handlePause}>
          <img
            id="playPauseBtnImage"
            className="playerBtnImage"
            alt="Play/Pause"
            src={isPlaying ? icons['pause.png'] : icons['play.png']}
          ></img>
        </button>
        <button id="forward5Btn" className="playerBtn darkenOnClick glowOnHover">
          <img
            id="forward5BtnImage"
            className="playerBtnImage"
            alt="Forward 5s"
            src={icons['forward_5.png']}
          ></img>
        </button>
        <button id="forward30Btn" className="playerBtn darkenOnClick glowOnHover">
          <img
            id="forward30BtnImage"
            className="playerBtnImage"
            alt="Forward 30s"
            src={icons['forward_30.png']}
          ></img>
        </button>
        <button id="fastForwardBtn" className="playerBtn darkenOnClick glowOnHover">
          <img
            id="fastForwardBtnImage"
            className="playerBtnImage"
            alt="Fast Forward"
            src={icons['skip_next.png']}
          ></img>
        </button>
      </div>
    </div>
  )
}

export default Player
