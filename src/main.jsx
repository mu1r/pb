import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import BuilderOSDashboard from './BuilderOSDashboard.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BuilderOSDashboard />
  </StrictMode>,
)
