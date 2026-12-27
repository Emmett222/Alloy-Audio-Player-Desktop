/**
 * Stores the icons globally for all the components to grab from.
 * This is so every component doesn't keep all the icons individually in memory.
 *
 * @author Emmett Grebe
 * @version 12-27-2026
 */

import { createContext, useContext, useEffect, useState } from 'react'

const IconContext = createContext<Record<string, string>>({})

export function useIcons() {
  return useContext(IconContext)
}

function IconProvider({ children }: { children: React.ReactNode }) {
  const [icons, setIcons] = useState<Record<string, string>>({})
  useEffect(() => {
    window.api.getIcons().then((returnedIcons) => {
      setIcons(returnedIcons)
    })
  }, []) // Empty to run on mount.

  return (
    // No ID or Classname since this is an invisible provider wrapper.
    <IconContext.Provider value={icons}>{children}</IconContext.Provider>
  )
}

export default IconProvider
