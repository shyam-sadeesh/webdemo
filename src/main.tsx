import React from 'react'
import ReactDOM from 'react-dom/client'
// Default styling — pico.css. Override or replace per requirements/requirements.md.
import '@picocss/pico/css/pico.min.css'
import './styles/custom.css'
import { App } from './App'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
