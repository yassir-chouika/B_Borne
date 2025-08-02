import { Link } from "react-router-dom";
import PropTypes from "prop-types";

export const MobileMenu = ({ isOpen, toggleMenu, navLinks = [] }) => {
  return (
    <div
      className={`${
        isOpen ? "block" : "hidden"
      } md:hidden border-t border-gray-800`}
    >
      <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
        {navLinks.map((link) => (
          <Link
            key={link.id}
            to={`#${link.id}`}
            onClick={toggleMenu}
            className="block px-3 py-2 text-base font-medium text-gray-300 hover:blood-text hover:bg-gray-800 rounded-md"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
};

MobileMenu.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  toggleMenu: PropTypes.func.isRequired,
  navLinks: PropTypes.array,
};

MobileMenu.defaultProps = {
  navLinks: [],
};
