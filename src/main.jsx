import React, { Suspense, lazy } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import './index.css'

// The new design ships its own global CSS, so it is split out and only loaded
// when one of its routes is visited. Existing routes never receive it.
const MApp = lazy(() => import('./m/App'))
const MThankYou = lazy(() => import('./m/ThankYouRoute'))

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/register" element={<App />} />
        <Route path="/au" element={<App />} />
        <Route path="/au/*" element={<App />} />
        <Route path="/en-au" element={<App />} />
        <Route path="/en-au/*" element={<App />} />
        <Route path="/uk" element={<App />} />
        <Route path="/uk/*" element={<App />} />
        <Route path="/en-gb" element={<App />} />
        <Route path="/en-gb/*" element={<App />} />
        <Route path="/en-ca" element={<App />} />
        <Route path="/en-ca/*" element={<App />} />
        <Route path="/en-us" element={<App />} />
        <Route path="/en-us/*" element={<App />} />
        <Route path="/m-usa/thank-you" element={<MThankYou />} />
        <Route path="/m-uk/thank-you" element={<MThankYou />} />
        <Route path="/m-usa" element={<MApp />} />
        <Route path="/m-usa/*" element={<MApp />} />
        <Route path="/m-uk" element={<MApp />} />
        <Route path="/m-uk/*" element={<MApp />} />
      </Routes>
      </Suspense>
    </BrowserRouter>
  </React.StrictMode>
)
