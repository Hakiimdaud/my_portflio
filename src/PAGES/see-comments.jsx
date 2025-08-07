import Comments from "./comments"
import comm1 from "../PAGES/yerman.jpg"
import comm20 from "../PAGES/com20.jpg"
import comm3 from "../PAGES/com-1.jpg"
import comm24 from "../PAGES/com24.jpg"
import comm5 from "../PAGES/yerman.jpg"
import comm6 from "../PAGES/girl-park.jpg"
import comm7 from "../PAGES/ziyech.jpg"
import comm8 from "../PAGES/ziyech.jpg"
import comm9 from "../PAGES/com8.jpg"
import comm10 from "../PAGES/ziyech.jpg"
import { NavLink } from "react-router-dom"

function MoreComments() {
    return (
        <div>
            <div className="mt-14 flex sm:gap-48 sm:px-10 items-center">
            <NavLink to="/">
                <button className="bg-blue-400 text-white sm:px-10 px-4 py-2 rounded-lg mt-2 ml-[43%] mb-20">Back</button>
            </NavLink>
                <h1 className="text-4xl text-blue-400 font-bold sm:ml-[20%] ml-[14%] underline">All Comments</h1>
            </div>
            <div className="grid sm:grid-cols-2 grid-cols-1 sm:ml-10 ml-6 mt-16 ">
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
                commentImg={comm24}
                commentTitle="Dr : Rowdo"
            />    
            <Comments
                bgcolor="bg-blue-300 hover:bg-blue-500"
                commentImg={comm5}
                commentTitle="Eng Yoonis"
            />    
            <Comments
                bgcolor="bg-blue-300 hover:bg-blue-500"
                commentImg={comm10}
                commentTitle="Eng Ziyech"
            />    
            <Comments
                bgcolor="bg-blue-300 hover:bg-blue-500"
                commentImg={comm7}
                commentTitle="Eng Ziyech"
            />    
            <Comments
                bgcolor="bg-blue-300 hover:bg-blue-500"
                commentImg={comm9}
                commentTitle="Eng Ziyech"
            />    
            <Comments
                bgcolor="bg-blue-300 hover:bg-blue-500"
                commentImg={comm6}
                commentTitle="IQra"
            />    
            <Comments
                bgcolor="bg-blue-300 hover:bg-blue-500"
                commentImg={comm8}
                commentTitle="Alina"
            />     
 


            </div>
        </div>
    )
}
export default MoreComments