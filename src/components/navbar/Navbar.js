import React, { useEffect, useState } from "react";
import "./Navbar.css";
import { Link } from "react-scroll";

function Navbar() {

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {

    const handleScroll = () => {

      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  return (

    <nav className={scrolled ? "navbar navbar-scrolled" : "navbar"}>

      <div className="navbar-container">

        {/* LOGO */}
        <div className="logo">
          Chandu<span>Yadav</span>
        </div>


        {/* MENU */}
        <ul className="nav-menu">

          <li>
            <Link
              to="home"
              smooth={true}
              duration={500}
              offset={-70}
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="about"
              smooth={true}
              duration={500}
              offset={-70}
            >
              About
            </Link>
          </li>

          <li>
            <Link
              to="skills"
              smooth={true}
              duration={500}
              offset={-70}
            >
              Skills
            </Link>
          </li>

          <li>
            <Link
              to="experience"
              smooth={true}
              duration={500}
              offset={-70}
            >
              Experience
            </Link>
          </li>

          <li>
            <Link
              to="projects"
              smooth={true}
              duration={500}
              offset={-70}
            >
              Projects
            </Link>
          </li>

          <li>
            <Link
              to="contact"
              smooth={true}
              duration={500}
              offset={-70}
              className="contact-btn"
            >
              Contact
            </Link>
          </li>

        </ul>

      </div>

    </nav>

  );
}

export default Navbar;
