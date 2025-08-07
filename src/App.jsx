import { BrowserRouter, Route, Routes } from "react-router-dom"
import About from "./PAGES/About"
import Contact from "./PAGES/contact"
import Home from "./PAGES/home"
import MoreProjects from "./PAGES/see-projects"
import MoreSeminars from "./PAGES/see- seminars"
import MoreComments from "./PAGES/see-comments"

function App() {
  return <>
  <Routes>
    <Route path="/" element = {<Home />} />
    <Route path="/about" element = {<About />} />
    <Route path="/Contact" element = {<Contact />} />
    <Route path="/MoreProjects" element={<MoreProjects/>}/>
    <Route path="/Moreseminars" element={<MoreSeminars/>}/>
    <Route path="/MoreComments" element={<MoreComments />}/>

  </Routes>  
  
  </>
  
}
export default App