import { Link } from "react-router-dom";
import propic from "../../assets/Pro-pic.jpg";
import "./Header.css";



function Header() {
  return (
    <header>
        <div className="left-hero">

           <div className="hero-content">
            <h1>Full Stack Developer</h1>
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