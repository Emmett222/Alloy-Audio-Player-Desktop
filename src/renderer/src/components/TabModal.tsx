/**
 * A menu that pops up when the tab is clicked.
 *
 * @author Emmett Grebe
 * @version 12-27-2026
 */

import { useState } from 'react'

interface TabModalProps {
  children: React.JSX.Element
  image: string
  id: string
}

function TabModal({ children, image, id }: TabModalProps) {
  const [isOpen, setIsOpen] = useState(false)

  function handleTabClick() {
    setIsOpen((prev) => !prev)
  }
  return (
    <div id={id} className='tabModal-Wrapper'>
      <div id={id + 'Tab'} className="tabModal-Tab" onClick={handleTabClick}>
        <img id={id + 'TabImage'} className="tabModal-Image darkenOnClick" src={image} alt={id + ' Modal'}></img>
      </div>
      <div id={id + 'Modal'} className={`tabModal-Modal ${isOpen ? 'open' : ''}`}>
        {children}
      </div>
    </div>
  )
}

export default TabModal
