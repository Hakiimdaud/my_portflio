import Projects from "../myprojects"
import img2 from "../PAGES/dr_childs.webp"
import img3 from "../PAGES/host2.jpg"
import img4 from "../PAGES/host3.jpg"
import img5 from "../PAGES/retaurant.jpg"
import img6 from "../PAGES/reta2.jpg"
import img7 from "../PAGES/rest3.jpg"
import img8 from "../PAGES/port1.jpg"
import img9 from "../PAGES/port2.jpg"
import img10 from "../PAGES/port3.jpg"
import img11 from "../PAGES/tra1.jpg"
import img12 from "../PAGES/tra2.jpg"
import img13 from "../PAGES/tra3.jpg"
import { NavLink } from "react-router-dom"

function MoreProjects() {
    return (
        <div>
            <div className="mt-14 flex sm:gap-48 sm:px-10 items-center">
            <NavLink to="/">
                <button className="bg-blue-400 text-white sm:px-10 px-4 py-2 rounded-lg mt-2 ml-[43%] mb-20">Back</button>
            </NavLink>
                <h1 className="text-4xl text-blue-400 font-bold sm:ml-[20%] ml-[14%] underline">All Projects</h1>
            </div>
            <div className="grid sm:grid-cols-3 grid-cols-1 sm:ml-14 ml-10 sm:px-20 px-0">
                <Projects 
                 bgcolor="bg-blue-300 hover:bg-blue-500"
                 projectImg={img2}
                 projectTitle="Teenager Hopital" 
                 textt="Lorem ipsum dolor, sit amet consectetur 
                 adipisicing elit. Quas perspiciatis explicabo  
                 laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
                 />
                <Projects 
                bgcolor="bg-blue-300 hover:bg-blue-500" 
                projectImg={img4} 
                projectTitle="Young Hospital" 
                textt="Lorem ipsum dolor, sit amet consectetur 
                adipisicing elit. Quas perspiciatis explicabo  
                laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
                
                />
                <Projects 
                bgcolor="bg-blue-300 hover:bg-blue-500" 
                projectImg={img3} 
                projectTitle="Old Hospitals" 
                textt="Lorem ipsum dolor, sit amet consectetur 
                adipisicing elit. Quas perspiciatis explicabo  
                laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
                
                />
                <Projects 
                bgcolor="bg-blue-300 hover:bg-blue-500" 
                projectImg={img5} 
                projectTitle="Restaurant Uk" 
                textt="Lorem ipsum dolor, sit amet consectetur 
                adipisicing elit. Quas perspiciatis explicabo  
                laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
                
                />
                <Projects 
                bgcolor="bg-blue-300 hover:bg-blue-500" 
                projectImg={img6} 
                projectTitle="Restaurant Somalia" 
                textt="Lorem ipsum dolor, sit amet consectetur 
                adipisicing elit. Quas perspiciatis explicabo  
                laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
                
                />
                <Projects 
                bgcolor="bg-blue-300 hover:bg-blue-500" 
                projectImg={img7} 
                projectTitle="Restaurant USA" 
                textt="Lorem ipsum dolor, sit amet consectetur 
                adipisicing elit. Quas perspiciatis explicabo  
                laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
                
                />
                <Projects 
                bgcolor="bg-blue-300 hover:bg-blue-500" 
                projectImg={img8} 
                projectTitle="Portfolio" 
                textt="Lorem ipsum dolor, sit amet consectetur 
                adipisicing elit. Quas perspiciatis explicabo  
                laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
                
                />
                <Projects 
                bgcolor="bg-blue-300 hover:bg-blue-500" 
                projectImg={img9} 
                projectTitle="Portfolio" 
                textt="Lorem ipsum dolor, sit amet consectetur 
                adipisicing elit. Quas perspiciatis explicabo  
                laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
                
                />
                <Projects 
                bgcolor="bg-blue-300 hover:bg-blue-500" 
                projectImg={img10} 
                projectTitle="Portfolio" 
                textt="Lorem ipsum dolor, sit amet consectetur 
                adipisicing elit. Quas perspiciatis explicabo  
                laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
                
                />
                <Projects 
                bgcolor="bg-blue-300 hover:bg-blue-500" 
                projectImg={img11} 
                projectTitle="Travel world" 
                textt="Lorem ipsum dolor, sit amet consectetur 
                adipisicing elit. Quas perspiciatis explicabo  
                laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
                
                />
                <Projects 
                bgcolor="bg-blue-300 hover:bg-blue-500" 
                projectImg={img12} 
                projectTitle="Journey" 
                textt="Lorem ipsum dolor, sit amet consectetur 
                adipisicing elit. Quas perspiciatis explicabo  
                laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
                />
                <Projects 
                bgcolor="bg-blue-300 hover:bg-blue-500" 
                projectImg={img13} 
                projectTitle="On Vocation" 
                textt="Lorem ipsum dolor, sit amet consectetur 
                adipisicing elit. Quas perspiciatis explicabo  
                laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
                />
            </div>
        
        </div>
    )
}
export default MoreProjects