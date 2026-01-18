import { useState } from "react";
import { Link, NavLink } from "react-router-dom"; // import NavLink

const menuItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navLinkClasses = ({ isActive }) =>
    `hover:text-orange-500 transition ${isActive ? "text-orange-500" : "text-white"}`;

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#1E1E1E] z-50">
      <div className="max-w-7xl mx-auto py-5 px-4 flex items-center justify-between">
        <Link to='/'>
          <h1 className="text-xl font-bold text-white">
            SHOAYEB<span className="text-orange-500">WEB</span>
          </h1>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          {menuItems.map((item) => (
            <li key={item.name}>
              <NavLink to={item.path} className={navLinkClasses}>
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        <button className="hidden md:block bg-orange-500 text-white px-5 py-2 rounded-md text-sm">
          Download CV
        </button>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl text-white"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#1E1E1E] flex flex-col items-center py-6 space-y-4">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={navLinkClasses}
              onClick={() => setOpen(false)}
            >
              {item.name}
            </NavLink>
          ))}

          <button className="bg-orange-500 text-white px-6 py-2 rounded-md mt-2">
            Download CV
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
