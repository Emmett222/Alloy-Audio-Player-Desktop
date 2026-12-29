import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import IconProvider from './components/IconContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <IconProvider>
      <App />
    </IconProvider>
  </StrictMode>
)
