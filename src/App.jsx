import React from 'react'
import { Route,Routes,Link } from 'react-router'
import Home from './Home'
import About from './About'
import Gallery from './Gallery'

const App = () => {
  return (
    <>
    <ul><Link to={"/"}>Home</Link></ul>
    <ul><Link to={"/about"}>About</Link></ul>
    <ul><Link to={"/gallery"}>Gallery</Link></ul>

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path='/gallery' element={<Gallery />}/>
    </Routes>
    
    </>
  )
}

export default App