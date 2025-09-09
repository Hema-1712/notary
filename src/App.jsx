

import React, { useState, useEffect } from 'react';
import './App.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
// React Router
import { HashRouter, Routes, Route } from "react-router-dom";

// Components

import Signin from './components/Signin';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Blog from './components/Blog';
import Service from './components/Service';
import Pricess from './components/pricess';




function App() {
  const [count, setCount] = useState(0);

  // Initialize AOS animations
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <HashRouter>
           <div style={{ backgroundColor: 'black',fontFamily:'sans-serif'}}>

      <Routes>

        <Route path="/Signin" element={<Signin/>} />
               <Route path="/" element={<Home/>} />
        <Route path="/About" element={<About/>} />
        <Route path="/Contact" element={<Contact/>} />
        <Route path="/Blog" element={<Blog/>} />
        <Route path="/Service" element={<Service/>} />
        <Route path="/Pricess" element={<Pricess/>} />

      </Routes>
      </div>
    </HashRouter>
  );
}

export default App;
