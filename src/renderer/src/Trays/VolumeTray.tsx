import { useIcons } from '@renderer/components/IconContext'
import TabModal from '@renderer/components/TabModal'
import { useState } from 'react'

function VolumeTray() {
  const icons = useIcons()

  const [volume, setVolume] = useState(50)

  function toPercent(val: number, min: number, max: number): number {
    return ((val - min) / (max - min)) * 100
  }
icons['volume_loud.png']
  return (
    <TabModal image={volume == 0 ? icons['volume_off.png'] : (volume < 50 ? icons['volume_low.png'] : icons['volume_loud.png'])} id={'volumeModal'}>
      <div id="volumeSlider" className="vertSliderWithLabels">
        <p>Volume</p>
        <input
          id="speedBar"
          type="range"
          className="verticalRangeBar mixerSlider"
          min={0}
          max={100}
          step={0.05}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          style={{ '--progress': `${toPercent(volume, 0, 100)}%` } as React.CSSProperties}
        />
        <p>{volume.toFixed(0)}%</p>
      </div>
    </TabModal>
  )
}

export default VolumeTray
