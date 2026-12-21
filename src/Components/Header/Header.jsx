import { Link } from "react-router-dom";
import propic from "../../assets/Pro-pic.jpg";
import "./Header.css";
import { useEffect, useRef } from "react";



function Header() {
const headRef = useRef(null);
const {gsap, SplitText, ScrollTrigger} = window;
gsap.registerPlugin(SplitText, ScrollTrigger);
useEffect(()=>{
  

  const split = SplitText.create(headRef.current,{
    type:"chars"
  });

  gsap.from(split.chars, {
    x:-20,
    opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger:{
        trigger: headRef.current,
        start: "top 80%",
        toggleActions: "play reset play reset",
      }
  })

 return ()=>{
   gsap.scrollTrigger?.kill();
      gsap.kill;
  split.revert();
 }

},[])

  return (
    <header>
        <div className="left-hero">

           <div className="hero-content">
            <h1 ref={headRef}>Full Stack Developer</h1>
            <p>Hi, I'm <span className="highlight">Puja</span>. I'm a full Stack Developer skilled in building responsive, scalable, and user-friendly web applications.Experienced in developing both frontend and backend solutions using modern technologies and best development practices.Passionate about writing clean, efficient code and creating reliable software that delivers a great user experience. </p>
           </div>
           <div className="btn-div" >
           <button className="hero-btn"> <Link to="/about">View More</Link></button>
           <button className="hero-btn hero-btn2 "> <Link to="https://github.com/shreecodeshubb/">My works ➡</Link></button>
           </div>
            
            
        </div>
        <div className="right-hero">
          <img src={propic} alt="" />
        </div>
    </header> 
  )
}

export default Header