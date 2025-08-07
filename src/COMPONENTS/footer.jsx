// src/components/Footer.jsx
import React from "react";
import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <>
      <div className="bg-blue-400 w-full pt-16 pb-10 text-white font-bold px-6">
        <div className="flex flex-col sm:flex-row justify-between gap-10">
          {/* Left Side: Name + Bio + Icons */}
          <div className="space-y-4">
            <h1 className="text-3xl text-black font-bold">AbdiHakiim <span className="text-white">Daud</span></h1>
            <p className="text-white font-normal max-w-sm">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt
              libero omnis quos, possimus.
            </p>
            <div className="flex gap-4 text-2xl sm:ml-0 ml-20">
              {/* Replace hrefs with your real links */}
              <a
                href="https://wa.me/252614855958"
                target="_Hakiim Daud"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-whatsapp hover:text-green-300"></i>
              </a>
              <a
                href="https://www.instagram.com/king____ziyech_10?igsh=c3A0cWVjd3RwaDRx&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-instagram hover:text-pink-500"></i>
              </a>

              <a href="https://www.facebook.com/share/1BATuZQwA2/?mibextid=wwXIfr">
                <i className="fa-brands fa-square-facebook hover:text-blue-500 "></i>
              </a>
              <a href="cabdihakiim395@gmail.com">
                <i className="fa-solid fa-envelope hover:text-yellow-300"></i>
              </a>
            </div>
          </div>

          {/* Middle: Pages */}
          <div className="space-y-2 text-center">
              <h1 className="text-xl">Pages</h1>
            <NavLink to="/">
              <p className="font-normal">Home</p>
            </NavLink>
            <NavLink to="/about">
              <p className="font-normal">About</p>
            </NavLink>
            <NavLink to="/contact">
              <p className="font-normal">About</p>
            </NavLink>
          </div>

          {/* Right: About Links */}
          <div className="space-y-2 text-center">
            <h1 className="text-xl">Information</h1>
            <NavLink to="/MoreProjects">
              <p className="font-normal">Projects</p>
            </NavLink>

            <NavLink to="Moreseminars">
              <p className="font-normal">Seminars</p>
            </NavLink>

            <NavLink to="/MoreComments">
              <p className="font-normal">Tetimonial</p>
            </NavLink>

          </div>
        </div>
      </div>
    </>
  );
}
