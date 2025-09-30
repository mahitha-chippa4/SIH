import React from 'react'
import ReactDOM from 'react-dom/client'
import { ErrorBoundary } from './ErrorBoundary'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App'
import Landing from './pages/Landing'
import RoutesConverter from './pages/RoutesConverter'
import './global.css'

const rootEl = document.getElementById('root')!

// Visual mounting indicator
const mountBanner = document.createElement('div')
mountBanner.textContent = 'App mounting...'
mountBanner.style.position = 'fixed'
mountBanner.style.top = '8px'
mountBanner.style.right = '8px'
mountBanner.style.background = '#ecf0f1'
mountBanner.style.border = '1px solid #bdc3c7'
mountBanner.style.padding = '6px 10px'
mountBanner.style.borderRadius = '4px'
mountBanner.style.zIndex = '9999'
document.body.appendChild(mountBanner)

const router = createBrowserRouter([
  { path: '/', element: <Landing /> },
  { path: '/simulator', element: <App /> },
  { path: '/routes-converter', element: <RoutesConverter /> },
])

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <ErrorBoundary>
      <video 
        className="bg-video" 
        autoPlay 
        muted 
        loop 
        playsInline
        onLoadedData={() => console.log('Video loaded successfully')}
        onError={(e) => console.error('Video error:', e)}
      >
        <source src="/assets/preview.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <RouterProvider router={router} />
    </ErrorBoundary>
  </React.StrictMode>,
)

// Remove banner after mount
setTimeout(() => {
  mountBanner.remove()
}, 2000)
