import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import '../design-reference/frontend-webb/assets/allia-tokens.css'
import '../design-reference/frontend-webb/onboarding.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
