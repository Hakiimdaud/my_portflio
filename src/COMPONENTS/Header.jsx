import { useState } from "react";
import { NavLink } from "react-router-dom";

function Header() {
  const [isOpen, setIsOpen] = useState(false); // toggle for mobile menu

  const HandleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <div className="flex items-center justify-between px-6 sm:px-20 mt-4">
        <h1 className="text-3xl font-bold">AbdiHakiim <span className="text-white">Daud</span></h1>

        {/* Desktop Menu */}
        <ul className="sm:flex gap-10 text-2xl font-semibold hidden">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </ul>

        {/* Mobile Icon Button */}
        <button onClick={HandleOpen} className="sm:hidden text-3xl">
          {isOpen ? (<i className="fa-solid fa-x"></i>) : (<i className="fa-solid fa-bars"></i>)}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="flex flex-col items-center gap-6 text-xl font-semibold py-4 sm:hidden">
          <NavLink to="/" onClick={HandleOpen}>Home</NavLink>
          <NavLink to="/about" onClick={HandleOpen}>About</NavLink>
          <NavLink to="/contact" onClick={HandleOpen}>Contact</NavLink>
        </ul>
      )}
    </>
  );
}

export default Header;
