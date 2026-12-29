import { useIcons } from '@renderer/components/IconContext'
import TabModal from '@renderer/components/TabModal'

function QueueTray() {
  const icons = useIcons()

  return (
    <TabModal image={icons['queue.png']} id={'queueModal'}>
      <div>
        <p>I am a placeholder song</p>
        <p>I am a placeholder song 2</p>
        <p>I am a placeholder song 3</p>
        <p>I am a placeholder song 4</p>
      </div>
    </TabModal>
  )
}

export default QueueTray
