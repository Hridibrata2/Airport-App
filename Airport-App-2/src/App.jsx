import React from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router";
import Welcome from './Pages/Welcome.jsx'
import Navbar from './components/Navbar/Navbar.jsx'
import Dashboard from './Pages/Dashboard.jsx';
import Map from './Pages/Map.jsx';
import Settings from './Pages/Settings.jsx';

function App() {

  return (
    <>
    <Router>
      <Routes>
        <Route path='/' element={<Welcome />} />
        <Route path='/dashboard' element={
          <>
          <Navbar />
          <Dashboard />
          </>
        }
          />
          <Route path='/map' element={
            <>
            <Navbar />
            <Map />
            </>
          }
          />
          <Route path='/settings' element={
            <>
            <Navbar />
            <Settings />
            </>
          }
          />
      </Routes>
    </Router>
    </>
  ) 
}

export default App
