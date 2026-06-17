import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
    setMenuOpen(false);
  };

  return (
    <nav
      className="
      fixed
      top-5
      left-1/2
      -translate-x-1/2
      w-[95%]
      max-w-7xl
      z-50
      bg-slate-900/70
      backdrop-blur-xl
      border
      border-slate-800
      rounded-3xl
      shadow-lg
      "
    >
      <div className="flex items-center justify-between px-6 py-5">
        
        {/* Logo */}
        <h1
          className="
          text-4xl
          font-black
          bg-gradient-to-r
          from-cyan-400
          to-purple-500
          bg-clip-text
          text-transparent
          cursor-pointer
          "
          onClick={() => scrollToSection("home")}
        >
          YS
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-10 text-slate-300 font-medium">
          <li
            onClick={() => scrollToSection("about")}
            className="cursor-pointer hover:text-cyan-400 transition"
          >
            About
          </li>

          <li
            onClick={() => scrollToSection("journey")}
            className="cursor-pointer hover:text-cyan-400 transition"
          >
            Journey
          </li>

          <li
            onClick={() => scrollToSection("skills")}
            className="cursor-pointer hover:text-cyan-400 transition"
          >
            Skills
          </li>

          <li
            onClick={() => scrollToSection("projects")}
            className="cursor-pointer hover:text-cyan-400 transition"
          >
            Projects
          </li>

          <li
            onClick={() => scrollToSection("contact")}
            className="cursor-pointer hover:text-cyan-400 transition"
          >
            Contact
          </li>
        </ul>

        {/* Desktop Resume Button */}
        <button
          onClick={() =>
            window.open("/Yazhini_Resume.pdf", "_blank")
          }
          className="
          hidden
          lg:block
          bg-gradient-to-r
          from-cyan-500
          to-purple-500
          px-6
          py-3
          rounded-xl
          font-medium
          hover:scale-105
          transition
          "
        >
          View Resume
        </button>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-slate-800">
          <ul className="flex flex-col items-center py-6 gap-6 text-slate-300">

            <li
              onClick={() => scrollToSection("about")}
              className="cursor-pointer hover:text-cyan-400"
            >
              About
            </li>

            <li
              onClick={() => scrollToSection("journey")}
              className="cursor-pointer hover:text-cyan-400"
            >
              Journey
            </li>

            <li
              onClick={() => scrollToSection("skills")}
              className="cursor-pointer hover:text-cyan-400"
            >
              Skills
            </li>

            <li
              onClick={() => scrollToSection("projects")}
              className="cursor-pointer hover:text-cyan-400"
            >
              Projects
            </li>

            <li
              onClick={() => scrollToSection("contact")}
              className="cursor-pointer hover:text-cyan-400"
            >
              Contact
            </li>

            <button
              onClick={() =>
                window.open("/Yazhini_Resume.pdf", "_blank")
              }
              className="
              bg-gradient-to-r
              from-cyan-500
              to-purple-500
              px-6
              py-3
              rounded-xl
              "
            >
              View Resume
            </button>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;