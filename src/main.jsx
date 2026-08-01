import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react'
import './index.css'
import App from './App.jsx'
import AuthContext from './context/AuthContext.jsx'
import TaskCoontext from './context/TaskCoontext.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthContext>
      <TaskCoontext>
        <App />
        </TaskCoontext>
    </AuthContext>
  
  </React.StrictMode>,
)
