import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="text-white pt-10 bg-[#1E1E1E]">
      {/* Logo */}
      <div className="flex flex-col items-center mb-6">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold">SHOAYEB</h1>

        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex flex-wrap justify-center gap-6 mb-6 text-gray-300">
        <a href="#home" className="hover:text-orange-500 transition">
          Home
        </a>
        <a href="#about" className="hover:text-orange-500 transition">
          About Me
        </a>
        <a href="#services" className="hover:text-orange-500 transition">
          Services
        </a>
        <a href="#projects" className="hover:text-orange-500 transition">
          Projects
        </a>
        <a href="#testimonials" className="hover:text-orange-500 transition">
          Testimonials
        </a>
        <a href="#contact" className="hover:text-orange-500 transition">
          Contact
        </a>
      </div>

      {/* Social Icons */}
      <div className="flex justify-center gap-6 mb-6 text-gray-300">
        <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-orange-500 transition">
          <FaFacebookF />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-orange-500 transition">
          <FaTwitter />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-orange-500 transition">
          <FaInstagram />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-orange-500 transition">
          <FaLinkedinIn />
        </a>
      </div>

      {/* Copyright */}
      <div className="text-center text-gray-500 text-sm bg-black py-6">
        © 2026 <span className="text-orange-500 font-semibold">Shoayeb</span> All Rights Reserved, Inc.
      </div>
    </footer>
  );
};

export default Footer;
