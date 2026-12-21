import "./Navbar.css";
import {Link} from 'react-router-dom';
import { useEffect, useRef } from "react";
import logo from "../../assets/Pro-pic.jpg"
function Navbar() {
   const {gsap,SplitText} = window;
   gsap.registerPlugin(SplitText);

  

  useEffect(()=>{
   const split = SplitText.create(".logo-text", {
    type:"words"
   });

 gsap.from(split.words, {
    y: -100,
    duration:0.8,
     stagger: 0.1
   });

   return ()=>{
    split.revert();
   }
  },[])
   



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