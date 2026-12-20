import "./Navbar.css";
import {Link} from 'react-router-dom';
import { useEffect, useRef } from "react";
import logo from "../../assets/Pro-pic.jpg"
function Navbar() {
   const gsap = window.gsap;

   gsap.from(".logo-text", {
    x: 200,
    duration:1
   })

   



  return (
    <nav >
         {/* Logo */}
      <div className="logo">
       <span className="logo-text"> <Link to="/">Puja Dey</Link></span>
       {/* <img src={logo} alt="logo" /> */}
      </div>

      {/* side nav */}
      <ul className="side-nav">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About Me</Link></li>
        <li><Link to="/skills">Skills</Link></li>
        <li><Link to="https://github.com/shreecodeshubb/">Projects</Link></li>
        <li><Link to="/hobbies/explore">Hobbies</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar