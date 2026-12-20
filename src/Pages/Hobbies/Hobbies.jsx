import "./Hobbies.css";
import artimg from "../../assets/art-img.jpg"
import musicimg from "../../assets/music-img.jpg"
import phimg from "../../assets/phg-img.jpg"
import readimg from "../../assets/reading-img.jpg"
import MiniCard from "../../Components/miniCard/MiniCard";

import { i } from "motion/react-client";
function Hobbies() {
  return (
    <div className='hobby-main '>
       <div className='top-div'>
     <div className="flex justify-center items-center w-60 h-30"> <h1>My hobbies</h1>
     </div>


       </div>
       <div className='mid-div min-h-full   w-[80vw] flex flex-wrap gap-3.5 justify-center '>

         <MiniCard skill={{
                     img: artimg,
                     text: "Sketching"
                   }}/>

                   <MiniCard skill={{
                     img: musicimg,
                     text: "Music"
                   }}/>

                   <MiniCard skill={{
                     img: phimg,
                     text: "Photography"
                   }}/>
                   <MiniCard skill={{
                     img: readimg,
                     text: "Reading books"
                   }}/>

       </div>
       <div className='btm-div'>
         <p>Wanna explore my hobbies? </p>
          <button className="exp-btn">Explore More ➤</button>
       </div>

    </div>
  )
}

export default Hobbies
