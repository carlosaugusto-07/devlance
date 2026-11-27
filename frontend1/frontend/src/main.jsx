import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Home from './paginas/App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Home />
  </StrictMode>,
)
