import { useState } from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import HomePage from './pages/HomePage'
import CurrencyConverterPage from './pages/Currency_converter';
import ContactPage from './pages/Contact';

import './App.css'

function App() {
  

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/convert-currency" element={<CurrencyConverterPage/>} />
        <Route path="/contact" element={<ContactPage/>} />
      </Routes>
    </Router>
  )
}



export default App
