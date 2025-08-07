import { NavLink } from "react-router-dom"
import semi1 from "../PAGES/se1.jpg"
import semi2 from "../PAGES/se2.jpg"
import semi3 from "../PAGES/se3.jpg"
import semi4 from "../PAGES/se4.jpg"
import semi5 from "../PAGES/se5.jpg"
import semi6 from "../PAGES/se6.jpg"
import semi7 from "../PAGES/se7.jpg"
import semi8 from "../PAGES/se8.jpg"
import semi9 from "../PAGES/se9.jpg"
import Seminar from "../seminars"

function MoreSeminars() {
    return (
      <div>
            <div className="mt-14 flex sm:gap-48 sm:px-10 items-center">
            <NavLink to="/">
                <button className="bg-blue-400 text-white sm:px-10 px-4 py-2 rounded-lg mt-2 ml-[43%] mb-20">Back</button>
            </NavLink>
                <h1 className="text-4xl text-blue-400 font-bold sm:ml-[20%] ml-[14%] underline">All Seminars</h1>
            </div>

        <div className="grid sm:grid-cols-3 grid-cols-1 sm:ml-40 ml-10 ">
          <Seminar 
            bgcolor="bg-blue-300 hover:bg-blue-500"
            projectImg={semi1}
            projectTitle="Seminar Russia" 
            textt="Lorem ipsum dolor, sit amet consectetur 
              adipisicing elit. Quas perspiciatis explicabo  
              laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
            />
          <Seminar 
            bgcolor="bg-blue-300 hover:bg-blue-500"
            projectImg={semi2}
            projectTitle="Seminar India" 
            textt="Lorem ipsum dolor, sit amet consectetur 
              adipisicing elit. Quas perspiciatis explicabo  
              laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
            />
          <Seminar 
            bgcolor="bg-blue-300 hover:bg-blue-500"
            projectImg={semi3}
            projectTitle="Seminar Uganda" 
            textt="Lorem ipsum dolor, sit amet consectetur 
              adipisicing elit. Quas perspiciatis explicabo  
              laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
            />
          <Seminar 
            bgcolor="bg-blue-300 hover:bg-blue-500"
            projectImg={semi4}
            projectTitle="Seminar Somalia" 
            textt="Lorem ipsum dolor, sit amet consectetur 
              adipisicing elit. Quas perspiciatis explicabo  
              laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
            />
          <Seminar 
            bgcolor="bg-blue-300 hover:bg-blue-500"
            projectImg={semi5}
            projectTitle="Seminar Kenya" 
            textt="Lorem ipsum dolor, sit amet consectetur 
              adipisicing elit. Quas perspiciatis explicabo  
              laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
            />
          <Seminar 
            bgcolor="bg-blue-300 hover:bg-blue-500"
            projectImg={semi6}
            projectTitle="Seminar Turkey" 
            textt="Lorem ipsum dolor, sit amet consectetur 
              adipisicing elit. Quas perspiciatis explicabo  
              laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
            />
          <Seminar 
            bgcolor="bg-blue-300 hover:bg-blue-500"
            projectImg={semi7}
            projectTitle="Seminar France" 
            textt="Lorem ipsum dolor, sit amet consectetur 
              adipisicing elit. Quas perspiciatis explicabo  
              laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
            />
          <Seminar 
            bgcolor="bg-blue-300 hover:bg-blue-500"
            projectImg={semi8}
            projectTitle="Seminar Portugal" 
            textt="Lorem ipsum dolor, sit amet consectetur 
              adipisicing elit. Quas perspiciatis explicabo  
              laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
            />
          <Seminar 
            bgcolor="bg-blue-300 hover:bg-blue-500"
            projectImg={semi9}
            projectTitle="Seminar Bangladesh" 
            textt="Lorem ipsum dolor, sit amet consectetur 
              adipisicing elit. Quas perspiciatis explicabo  
              laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
            />


            </div>



      </div>
    )
}
export default MoreSeminars