import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { MainPage } from './pages/MainPage'
import { ColleaguePage } from './pages/ColleaguePage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/colleague/:id" element={<ColleaguePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
