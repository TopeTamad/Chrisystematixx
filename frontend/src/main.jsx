import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import AdminLogin from './pages/AdminLogin.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import { Auth } from './lib/api.js'

function Protected({ children }) {
  if (!Auth.isAuthed()) return <Navigate to="/admin" replace />
  return children
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route
          path="/dashboard"
          element={
            <Protected>
              <AdminDashboard />
            </Protected>
          }
        />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
