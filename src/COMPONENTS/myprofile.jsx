import { NavLink } from "react-router-dom"
import image from "../PAGES/ziyech.jpg"
function Profile(props) {
    return <>
        <div>
            <div class="sm:flex-row sm:flex justify-around  sm:items-center  ml-[20px] mt-[120px]">
                <div class="sm:w-[500px] w-[300px] pt-30">
                    <h1 class="pb-[10px] font-bold sm:text-5xl text-3xl underline">{props.Titlenames}</h1>
                    <p className="">Hi, I'm <span className="font-semibold text-blue-600">Abdihakim Daud</span>, a passionate  front-end developer who enjoys creating beautiful and functional websites using modern tools like React and Tailwind CSS Feel free to reach out via the form or contact me directly.</p>
                    <div className="space-x-4 mt-2 sm:ml-0 ml-24">
                        <i class="fa-brands fa-instagram"></i>
                        <i class="fa-brands fa-whatsapp"></i>
                        <i class="fa-brands fa-square-facebook"></i>
                        <i class="fa-brands fa-behance"></i>
                    </div>
                    <NavLink to="/about">
                        <button className="bg-blue-400 text-white sm:px-10 px-4 py-2 rounded-lg mt-4 sm:ml-0 ml-28">See More</button>
                    </NavLink>
                </div>
                <img className="sm:w-[250px] w-[300px] sm:h-[250px] h-[300px] sm:ml-0 ml-6 mt-9 sm:rounded-full bg-blue-600 border-2 border-blue-600  rounded-full " src={image} alt="" />
            </div>
        </div>

    </>

}
export default Profile 