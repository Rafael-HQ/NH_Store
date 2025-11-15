import {  } from 'react'
import { Routes, Route } from 'react-router-dom';
import './App.css'
import HomePage from './pages/HomePage'
import LigaPage from './pages/LigaPage';

function App() {

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/liga/:ligaSlug" element={<LigaPage />} />
    </Routes>
    
  )
}

export default App
