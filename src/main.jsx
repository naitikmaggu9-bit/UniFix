import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Restore saved theme and display density on initial load so Dark Mode persists across refreshes
try {
  if (localStorage.getItem('unifix_theme') === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark')
  }
  if (localStorage.getItem('unifix_density') === 'compact') {
    document.documentElement.setAttribute('data-density', 'compact')
  }
} catch {
  // Ignore localStorage access errors
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
