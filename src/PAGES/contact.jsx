import Footer from "../COMPONENTS/footer"
import Header from "../COMPONENTS/Header"
import Profile from "../COMPONENTS/myprofile"

function Contact() {
    return <>
    <div className="bg-blue-400 py-2">
        <Header />
    </div> 
    <div className="min-h-screen bg-white px-6 py-16 text-gray-800">
      <div className="sm:ml-28 ">
        <div className="sm:-ml-20 -mt-10">
        <Profile 
        Titlenames = "Contact me"
        />
        </div>


        {/* Contact Info */}
        <div className="grid md:grid-cols-2 gap-12 mt-20">
          {/* Left: Contact Info */}
          <div className="text-2xl font-bold text-blue-500 space-y-10">
              {/* Replace hrefs with your real links */}
              <div>
              <a
                href="https://wa.me/252614855958"
                target="_Hakiim Daud"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-whatsapp text-green-400 hover:text-green-300"></i>
              </a>
              whatsapp
              </div>
              <div>
              <a
                href="https://www.instagram.com/king____ziyech_10?igsh=c3A0cWVjd3RwaDRx&utm_source=qr"
                target="_blank"
                rel=""
              >
                <i className="fa-brands fa-instagram text-pink-500 hover:text-pink-300"></i>
              </a>
              Instagram
              </div>
              <div>
              <a href="#">
                <i className="fa-brands fa-square-facebook hover:text-blue-300"></i>
              </a>Facebook
              </div>
              <div>
              <a href="cabdihakiim395@gmail.com">
                <i className="fa-solid fa-envelope text-orange-400 hover:text-yellow-300"></i>
              </a>Email
              </div>

            </div>

          {/* Right: Contact Form */}
            <form>
            <div>
                <label className="block mb-1 font-semibold">Your Name</label>
                <input
                type="text"
                name="name"
                required
                className="w-full border border-gray-300 p-3 rounded"
                placeholder="Enter your name"
                />
            </div>

            <div>
                <label className="block mb-1 font-semibold">Your Email</label>
                <input
                type="email"
                name="email"
                required
                className="w-full border border-gray-300 p-3 rounded"
                placeholder="Enter your email"
                />
            </div>

            <div>
                <label className="block mb-1 font-semibold">Your Message</label>
                <textarea
                name="message"
                required
                rows="4"
                className="w-full border border-gray-300 p-3 rounded"
                placeholder="Write your message..."
                ></textarea>
            </div>

            <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition"
            >
                Send Message
            </button>
            </form>
        </div>
      </div>
    </div>  
    <Footer /> 
    </>
    
}
export default Contact