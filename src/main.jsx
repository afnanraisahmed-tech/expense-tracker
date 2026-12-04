import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx' // <--- Yahan change karein

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)