import "./About.css"
import { motion } from "motion/react"
function About() {
  return (
    <motion.div className="about-main"    initial={{opacity:0, scale:1}}
    whileInView={{opacity:1, x:0 , scale:1.1}}
    transition={{duration:1.5, ease:"easeOut"}}
    viewport={{amount: 0.3}}>
        
       
          <div> <h1>Little bit about me</h1></div>
           
<div className="about-content">

            <p>

I’m a passionate Full Stack Developer focused on building modern, responsive, and scalable web applications.
 
 I'm a curious mind with a passion for technology, creativity, and continuous learning.

My journey into development started with the MERN stack, where I built two full-stack projects and published them on GitHub. Since then, I've expanded my technical knowledge by exploring Python, Django, NumPy, Docker, and Microservices architecture.

Beyond coding, I have a creative side too. I enjoy singing, playing guitar, sketching, and getting lost in books. These hobbies give me different ways to express myself, explore ideas, and see the world from new perspectives.

I love balancing logic with creativity , whether it's solving a programming problem, building something from scratch, sketching a face, or learning a new song.

I'm always curious, always creating, and always learning something new.

</p>
       </div>
    </motion.div>
  )
}

export default About