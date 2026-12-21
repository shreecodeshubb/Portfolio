import "./About.css"
import { useRef, useEffect} from "react";
import { motion } from "motion/react"
function About() {

  const {gsap, SplitText, ScrollTrigger} = window;
  
  gsap.registerPlugin(SplitText, ScrollTrigger);
  const paraRef = useRef(null);

  useEffect(()=>{
     const split = SplitText.create(paraRef.current,{
      type:"lines"
     });

     gsap.from(split.lines,{
      y:-10,
      duration:1,
       stagger: 0.09,
       opacity:0,
      ease: "power3.out",

       scrollTrigger: {
        trigger: paraRef.current,
        start: "top 80%",
        toggleActions: "play reset play reset",
      },
     })


     return ()=>{
      gsap.scrollTrigger?.kill();
      gsap.kill;
      split.revert();
     }
  },[])



  return (
    <motion.div className="about-main"    initial={{opacity:0, scale:1}}
    whileInView={{opacity:1, x:0 , scale:1.1}}
    transition={{duration:1.5, ease:"easeOut"}}
    viewport={{amount: 0.3}}>
        
       
          <div> <h1>Little bit about me </h1></div>
           
<div className="about-content">

            <p ref={paraRef}>

I’m a passionate Full Stack Developer focused on building modern, responsive, and scalable web applications.
 
 I'm a curious mind with a passion for technology, creativity, and continuous learning.

My journey into development started with the MERN stack, where I built two full-stack projects and published them on GitHub. Since then, I've expanded my technical knowledge by exploring Python, Django, NumPy, Docker, and Microservices architecture.

Beyond coding, I have a creative side too. I enjoy singing, playing guitar, sketching, and getting lost in books. These hobbies give me different ways to express myself, explore ideas, and see the world from new perspectives.

I love balancing logic with creativity , whether it's solving a programming problem, building something from scratch, sketching a face, or learning a new song.

I'm always curious, always creating, and always learning something new.
<br />
<br />
<span className="center block">— that's all about me ♡</span>

</p>
{/* <br /> */}
       </div>
    </motion.div>
  )
}

export default About