import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import NavComp from './components/NavComp';
import LoginComp from './components/LoginComp';
import HomeComp from './components/HomeComp';
import RegForm from './components/RegForm';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';


function App() {
  const [user, setUser] = useState(
    {}
  );

  const getUserData = (data) => {
    setUser(data)
  }
  console.log(user);


  return (
    <>
      <BrowserRouter>
        <NavComp />
        <Toaster />
        <Routes>
          <Route path="/login-page" element={<LoginComp />} />
          <Route path="/" element={<HomeComp />} />
          <Route path="/signup-page" element={<RegForm getUserData={getUserData} />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
