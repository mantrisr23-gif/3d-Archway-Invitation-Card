import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { PerformanceProvider } from './providers/PerformanceProvider'
import { LenisProvider } from './providers/LenisProvider'
import './styles/global.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PerformanceProvider>
      <LenisProvider>
        <App />
      </LenisProvider>
    </PerformanceProvider>
  </StrictMode>,
)