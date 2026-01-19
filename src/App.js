import React from 'react'
import Navbar from './Navbar'
import Home from './Home';

import Contact from './Contact';
import Gallery from './Gallery';
import About from './About';
import { BrowserRouter as Router ,Route,Routes } from 'react-router-dom';
const App = () => {
  return (
    <>
    
   <Router>
<Navbar></Navbar>
    <Routes>
      <Route path='/' element={<Home/>}></Route>

       <Route path='/About' element={<About/>}></Route>
      
         <Route path='/Gallery' element={<Gallery/>}></Route>
            <Route path='/Contact' element={<Contact/>}></Route>
    </Routes>
   </Router>
   {/* <Footer></Footer> */}
    </>
  )
}

export default App
