import { useIcons } from '@renderer/components/IconContext'
import TabModal from '@renderer/components/TabModal'
import { useState } from 'react'

function MixerTray() {
  const icons = useIcons()

  const [speed, setSpeed] = useState(1)
  const [treble, setTreble] = useState(0)
  const [bass, setBass] = useState(0)
  const [pitch, setPitch] = useState(0)
  const [reverb, setReverb] = useState(0)
  const [bitcrush, setBitcrush] = useState(0)
  const [direction, setDirection] = useState(0)

  function toPercent(val: number, min: number, max: number): number {
    return ((val - min) / (max - min)) * 100
  }

  return (
    <TabModal image={icons['mix_song.png']} id={'mixerModal'}>
      <div id="mixerSliders">
        <div className="vertSliderWithLabels">
          <p>Speed</p>
          <input
            id="speedBar"
            type="range"
            className="verticalRangeBar mixerSlider"
            min={0.5}
            max={10}
            step={0.05}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            style={{ '--progress': `${toPercent(speed, 0.5, 10)}%` } as React.CSSProperties}
          />
          <p>{speed.toFixed(2)}x</p>
        </div>
        <div className="vertSliderWithLabels">
          <p>Treble</p>
          <input
            id="trebleBar"
            type="range"
            className="verticalRangeBar mixerSlider"
            min={-12}
            max={12}
            step={1}
            value={treble}
            onChange={(e) => setTreble(Number(e.target.value))}
            style={{ '--progress': `${toPercent(treble, -12, 12)}%` } as React.CSSProperties}
          />
          <p>{`${treble > 0 ? '+' : ''}${treble} dB`}</p>
        </div>
        <div className="vertSliderWithLabels">
          <p>Bass</p>
          <input
            id="bassBar"
            type="range"
            className="verticalRangeBar mixerSlider"
            min={-12}
            max={12}
            step={1}
            value={bass}
            onChange={(e) => setBass(Number(e.target.value))}
            style={{ '--progress': `${toPercent(bass, -12, 12)}%` } as React.CSSProperties}
          />
          <p>{`${bass > 0 ? '+' : ''}${bass} dB`}</p>
        </div>
        <div className="vertSliderWithLabels">
          <p>Pitch</p>
          <input
            id="pitchBar"
            type="range"
            className="verticalRangeBar mixerSlider"
            min={-12}
            max={12}
            step={1}
            value={pitch}
            onChange={(e) => setPitch(Number(e.target.value))}
            style={{ '--progress': `${toPercent(pitch, -12, 12)}%` } as React.CSSProperties}
          />
          <p>{`${pitch > 0 ? '+' : ''}${pitch} st`}</p>
        </div>
        <div className="vertSliderWithLabels">
          <p>Reverb</p>
          <input
            id="reverbBar"
            type="range"
            className="verticalRangeBar mixerSlider"
            min={0}
            max={100}
            step={1}
            value={reverb}
            onChange={(e) => setReverb(Number(e.target.value))}
            style={{ '--progress': `${toPercent(reverb, 0, 100)}%` } as React.CSSProperties}
          />
          <p>{reverb}%</p>
        </div>
        <div className="vertSliderWithLabels">
          <p>Bitcrush</p>
          <input
            id="bitcrushBar"
            type="range"
            className="verticalRangeBar mixerSlider"
            min={0}
            max={100}
            step={1}
            value={bitcrush}
            onChange={(e) => setBitcrush(Number(e.target.value))}
            style={{ '--progress': `${toPercent(bitcrush, 0, 100)}%` } as React.CSSProperties}
          />
          <p>{bitcrush}%</p>
        </div>
        <div className="vertSliderWithLabels">
          <p>Direction</p>
          <input
            id="directionBar"
            type="range"
            className="verticalRangeBar mixerSlider"
            min={0}
            max={1}
            step={1}
            value={direction}
            onChange={(e) => setDirection(Number(e.target.value))}
            style={{ '--progress': `${toPercent(direction, 0, 1)}%` } as React.CSSProperties}
          />
          <p>{direction === 0 ? 'Forward' : 'Reverse'}</p>
        </div>
      </div>
    </TabModal>
  )
}

export default MixerTray
