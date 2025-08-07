import { NavLink } from "react-router-dom"
import Header from "../COMPONENTS/Header"
import Profile from "../COMPONENTS/myprofile"
import Projects from "../myprojects"
import Seminar from "../seminars"
import Comments from "./comments"
import Footer from "../COMPONENTS/footer"
import ChatButton from "../chatwhtsapp"
import img1 from "../PAGES/dr_childs.webp"
import img2 from "../PAGES/business.avif"
import img3 from "../PAGES/retaurant.jpg"
import semi1 from "../PAGES/se1.jpg"
import semi2 from "../PAGES/se2.jpg"
import semi3 from "../PAGES/se3.jpg" 
import comm1 from "../PAGES/yerman.jpg"
import comm20 from "../PAGES/com20.jpg"
import comm3 from "../PAGES/com-1.jpg"
import comm4 from "../PAGES/com24.jpg"


function Home() {
    return <>
        <div className="bg-blue-400 py-2">
            <Header />
        </div>
        <Profile 
        Titlenames="Abihakiim Daud"
        />
            <h1 className="text-4xl text-blue-400 font-bold text-center mt-28">Our projects</h1>
        <div className="sm:px-40 px-10 mt-6">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos ab aspernatur itaque veritatis earum perspiciatis est laboriosam quis suscipit sapiente. ipsum dolor sit amet, consectetur adipisicing elit. Doloremque, quas repellendus vitae excepturi non blanditiis exercitationem quia ab porro ullam. ipsum dolor sit amet consectetur adipisicing elit. Vitae, magni!, ipsum dolor sit amet consectetur adipisicing elit. Veritatis repellat in quis ex iure alias dolor tempora voluptates vero quisquam!</p>
        </div>
        <div className="sm:flex grid-cols-1 gap-6 mt-2 sm:px-32 px-10">
            <Projects
                bgcolor="bg-blue-300 hover:bg-blue-500"
                projectImg={img1}
                projectTitle="Child-Hospital"
                textt ="Lorem ipsum dolor, sit amet consectetur 
                adipisicing elit. Quas perspiciatis explicabo  
                laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
            />
            <Projects
                bgcolor="bg-blue-300 hover:bg-blue-500"
                projectImg={img2}
                projectTitle="Business"
                textt="Lorem ipsum dolor, sit amet consectetur 
                adipisicing elit. Quas perspiciatis explicabo  
                laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
            />
            <Projects
                bgcolor="bg-blue-300 hover:bg-blue-500"
                projectImg={img3}
                projectTitle="Restaurant"
                textt="Lorem ipsum dolor, sit amet consectetur 
                adipisicing elit. Quas perspiciatis explicabo  
                laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
            />
        </div>
        <NavLink to="/MoreProjects">
            <button className="bg-blue-400 text-white sm:px-10 px-4 py-2 rounded-lg -mt-2 sm:ml-[43%] ml-[29%] mb-4 hover:bg-blue-500">View All projects</button>
        </NavLink>



{/* Seminar */}

            <h1 className="text-4xl text-blue-400 font-bold text-center mt-28">Our Seminars</h1>
                <div className="sm:px-40 px-10 mt-6">
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos ab aspernatur itaque veritatis earum perspiciatis est laboriosam quis suscipit sapiente. ipsum dolor sit amet, consectetur adipisicing elit. Doloremque, quas repellendus vitae excepturi non blanditiis exercitationem quia ab porro ullam. ipsum dolor sit amet consectetur adipisicing elit. Vitae, magni!, ipsum dolor sit amet consectetur adipisicing elit. Veritatis repellat in quis ex iure alias dolor tempora voluptates vero quisquam!</p>
                </div>
        <div className="sm:flex grid-cols-1 gap-6 mt-2 sm:px-32 px-10">
            <Seminar
            bgcolor="bg-blue-300 hover:bg-blue-500"
            projectImg={semi1}
            projectTitle="Seminar-UK"
            textt="Lorem ipsum dolor, sit amet consectetur 
            adipisicing elit. Quas perspiciatis explicabo  
            laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
            />
            <Seminar
            bgcolor="bg-blue-300 hover:bg-blue-500"
            projectImg={semi2}
            projectTitle="Seminar-USA"
            textt="Lorem ipsum dolor, sit amet consectetur 
            adipisicing elit. Quas perspiciatis explicabo  
            laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
            />
            <Seminar
            bgcolor="bg-blue-300 hover:bg-blue-500"
            projectImg={semi3}
            projectTitle="Seminar-CANADA"
            textt="Lorem ipsum dolor, sit amet consectetur 
            adipisicing elit. Quas perspiciatis explicabo  
            laborum alias nobis illo adipisci ullam! Libero excepturi recusandae accusamus molestiae."
            />
        </div>

        <NavLink to="/Moreseminars">
            <button className="bg-blue-400 text-white sm:px-10 px-4 py-2 rounded-lg mt-2 sm:ml-[43%] ml-[29%] mb-4">View All Seminars</button>
        </NavLink>


 {/* Comments        */}

            <h1 className="text-4xl text-blue-400 font-bold text-center mt-28">Our Testimonials</h1>
            <div className="sm:px-40 px-10 mt-6">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos ab aspernatur itaque veritatis earum perspiciatis est laboriosam quis suscipit sapiente. ipsum dolor sit amet, consectetur adipisicing elit. Doloremque, quas repellendus vitae excepturi non blanditiis exercitationem quia ab porro ullam. ipsum dolor sit amet consectetur adipisicing elit. Vitae, magni!, ipsum dolor sit amet consectetur adipisicing elit. Veritatis repellat in quis ex iure alias dolor tempora voluptates vero quisquam!</p>
            </div>
        <div className="grid sm:grid-cols-2 grid-cols-1 px-4 mt-10 sm:ml-4 ml-2">
            <Comments
                bgcolor="bg-blue-300 hover:bg-blue-500"
                commentImg={comm3}
                commentTitle="Dr : Mahdi"
            />
            <Comments
                bgcolor="bg-blue-300 hover:bg-blue-500"
                commentImg={comm20}
                commentTitle="Dr : Nasra"
            />
            <Comments
                bgcolor="bg-blue-300 hover:bg-blue-500"
                commentImg={comm1}
                commentTitle="Eng Yerman"
            />
            <Comments
                bgcolor="bg-blue-300 hover:bg-blue-500"
                commentImg={comm4}
                commentTitle="Dr : Rowdo"
            />
        </div>
        <NavLink to="/MoreComments">
            <button className="bg-blue-400 text-white sm:px-10 px-4 py-2 rounded-lg mt-2 sm:ml-[43%] ml-[29%] mb-20">View All Testimonials</button>
        </NavLink>
        <ChatButton />
        <Footer />




    

    </>

}
export default Home