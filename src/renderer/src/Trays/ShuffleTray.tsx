import { useIcons } from '@renderer/components/IconContext'
import TabModal from '@renderer/components/TabModal'
import { useState } from 'react'

function ShuffleTray() {
  const icons = useIcons()

  const [isShuffle, setIsShuffle] = useState(false)
  const [isRepeatOne, setIsRepeatOne] = useState(false)
  const [isRepeatPlaylist, setIsRepeatPlaylist] = useState(false)

  function handleShuffle() {
    setIsShuffle((prev) => !prev)
  }

  function handleRepeatOne() {
    setIsRepeatOne((prev) => !prev)
  }

  function handleRepeatPlaylist() {
    setIsRepeatPlaylist((prev) => !prev)
  }

  return (
    <TabModal image={icons['shuffle.png']} id={'shuffleModal'}>
      <div id="shuffleBtns">
        <button id="shuffleBtn" className="playerBtn" onClick={handleShuffle}>
          <img
            id="shuffleBtnImage"
            className={isShuffle ? "playerBtnImage on" : "playerBtnImage off"}
            alt="Shuffle"
            src={icons['shuffle.png']}
          ></img>
        </button>
        <button id="repeatOneBtn" className="playerBtn" onClick={handleRepeatOne}>
          <img
            id="rrepeatOneBtnImage"
            className={isRepeatOne ? "playerBtnImage on" : "playerBtnImage off"}
            alt="Repeat One"
            src={icons['repeat_one.png']}
          ></img>
        </button>
        <button id="repeatPlaylistBtn" className="playerBtn" onClick={handleRepeatPlaylist}>
          <img
            id="repeatPlaylistBtnImage"
            className={isRepeatPlaylist ? "playerBtnImage on" : "playerBtnImage off"}
            alt="Repeat Playlist"
            src={icons['repeat_playlist.png']}
          ></img>
        </button>
      </div>
    </TabModal>
  )
}

export default ShuffleTray
