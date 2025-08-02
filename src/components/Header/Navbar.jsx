import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useScrollSpy } from "../../hooks/useScrollSpy";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { MobileMenu } from "../Header/MobileMenu.jsx";
export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "lore", label: "Lore" },
    { id: "characters", label: "Characters" },
    { id: "weapons", label: "Weapons" },
    { id: "gallery", label: "Gallery" },
  ];

  const activeSection = useScrollSpy(navLinks.map((link) => link.id));

  return (
    <nav
      className={`fixed w-full z-50 bg-black ${
        scrolled ? "bg-opacity-95 shadow-lg" : "bg-opacity-90"
      } border-b border-gray-800 transition-all duration-300`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link
              to="/hero"
              className="flex-shrink-0 flex items-center hover:opacity-80 transition-opacity"
              onClick={() => setIsMenuOpen(false)}
            >
              <img
                className="h-8 w-auto"
                src="/s_b.png"
                alt="Bloodborne Logo"
              />
              <span className="ml-2 text-xl cinzel font-bold blood-text hidden md:block">
                BLOODBORNE
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:ml-6 md:flex md:items-center md:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.id} // Add this line - using the id as the unique key
                to={`#${link.id}`}
                className={`${
                  activeSection === link.id ? "blood-text" : "text-gray-300"
                } blood-drop px-3 py-2 text-sm font-medium hover:blood-text`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
              aria-label="Toggle menu"
            >
              <FontAwesomeIcon icon={faBars} className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMenuOpen}
        toggleMenu={toggleMenu}
        navLinks={navLinks}
      />
    </nav>
  );
};
