import Header from "../COMPONENTS/Header"
import Profile from "../COMPONENTS/myprofile"
import pict_1 from "../PAGES/html5.png"
import pict_2 from "../PAGES/css.png"
import pict_3 from "../PAGES/jscript.png"
import pict_4 from "../PAGES/react.png"
import pict_5 from "../PAGES/java.png"
import pict_6 from "../PAGES/Github.png"
import Footer from "../COMPONENTS/footer"

function About() {
    return <>
    <div className="bg-blue-400 py-2">
        <Header />
    </div>
    
    <Profile  
    Titlenames ="About me"
    />
    <div className=" bg-white text-gray-800 px-6 py-10"></div>

          <h2 className="text-4xl font-bold mb- text-center ">What I Learning</h2>
          <p className="text-3xl mb-8 text-center font-semibold ">
            Aspiring Front-End Developer | React & Java Enthusiast
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6 mb-28">
            <div className="bg-blue-200 p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300">
              <img
                src={pict_1}
                alt="HTML"
                className="w-[50%] h-36 mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-center mb-2">HTML</h3>
              <p className="text-center text-gray-600">
                Structure for web pages.
              </p>
            </div>

            <div className="bg-blue-200 p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300">
              <img
                src={pict_2}
                alt="CSS"
                className="w-[50%] h-36 mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-center mb-2">CSS</h3>
              <p className="text-center text-gray-600">
                Styling and design layout.
              </p>
            </div>

            <div className="bg-blue-200 p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300">
              <img
                src={pict_3}
                alt="JavaScript"
                className="w-[50%] h-36 mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-center mb-2">JavaScript</h3>
              <p className="text-center text-gray-600">
                Adds interactivity to pages.
              </p>
            </div>

            <div className="bg-blue-200 p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300">
              <img
                src={pict_4}
                alt="React"
                className="w-[50%] h-36 mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-center mb-2">React</h3>
              <p className="text-center text-gray-600">
                Build component-based UIs.
              </p>
            </div>

            <div className="bg-blue-200 p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300">
              <img
                src={pict_5}
                alt="Java"
                className="w-[50%] h-36 mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-center mb-2">Java</h3>
              <p className="text-center text-gray-600">
                OOP programming language.
              </p>
            </div>

            <div className="bg-blue-200 p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300">
              <img
                src={pict_6}
                alt="GitHub"
                className="w-[50%] h-36 mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-center mb-2">GitHub</h3>
              <p className="text-center text-gray-600">
                Code collaboration platform.
              </p>
            </div>
          </div>
          <Footer />
    





    
    </>
    
}
export default About