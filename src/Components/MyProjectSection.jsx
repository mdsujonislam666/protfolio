import { useState } from "react";
import { motion } from "framer-motion";
import project1 from "../assets/islamic.png";
import project2 from "../assets/trusteasyloan.png";
import project3 from "../assets/toystore.png";
import project4 from "../assets/project4.webp";
import project5 from "../assets/project5.jpg";


const allProjects = [
    {
    id: 5,
    category: "Web Design",
    title: "E-commerce Website",
    img: project1,
    description: "Responsive e-commerce site with product showcase and checkout.",
    tools: ["React.js", "Tailwind CSS", "Stripe"],
    live: "https://scintillating-syrniki-75f90b.netlify.app/",
    github: "https://github.com/mdsujonislam666/islamic-corner",
  },
  {
    id: 2,
    category: "Web Design",
    title: "TrustEasy Loan Website",
    img: project2,
    description: "Corporate website with responsive layout and interactive sections.",
    tools: ["React.js", "Tailwind CSS"],
    live: "https://trusteasy-loan.web.app/",
    github: "https://github.com/mdsujonislam666/TrustEasy-loan-client",
  },
      {
    id: 1,
    category: "Web Design",
    title: "E-commerce Website",
    img: project3,
    description: "Responsive e-commerce site with product showcase and checkout.",
    tools: ["React.js", "Tailwind CSS", "Stripe"],
    live: "https://tiny-sawine-2636e4.netlify.app/",
    github: "https://github.com/mdsujonislam666/islamic-corner",
  },
  {
    id: 3,
    category: "App Design",
    title: "Mobile App Design",
    img: project5,
    description: "UI design for a mobile app with smooth navigation flow.",
    tools: ["Figma", "Illustrator"],
    live: "#",
    github: "#",
  },
  {
    id: 4,
    category: "Graphic Design",
    title: "Branding Kit",
    img: project4,
    description: "Complete branding kit including logos, typography, and color palette.",
    tools: ["Photoshop", "Illustrator"],
    live: "#",
    github: "#",
  },


];

const categories = ["All", "Web Design", "App Design", "Graphic Design"];

const MyProjectSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? allProjects
      : allProjects.filter((project) => project.category === activeCategory);

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-0 py-20">
      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-50 mb-4">My Projects</h2>
        <p className="text-gray-100 max-w-2xl mx-auto">
          A selection of my recent work across web, app, UI/UX, and graphic design projects.
        </p>
      </div>

      {/* Category Buttons */}
      <div className="flex justify-center gap-4 mb-12 flex-wrap">
        {categories.map((cat, i) => (
          <button
            key={i}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
              cat === activeCategory
                ? "bg-orange-500 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {filteredProjects.map((project) => (
          <motion.div
            key={project.id}
            whileHover={{ scale: 1.03 }}
            className="relative rounded-xl overflow-hidden shadow-lg cursor-pointer"
          >
            <img
              src={project.img}
              alt={project.title}
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300 px-4 text-center">
              <h3 className="text-white font-semibold text-lg mb-2">{project.title}</h3>
              <p className="text-gray-200 text-sm mb-2">{project.description}</p>
              <p className="text-gray-300 text-xs mb-3">
                Tools: {project.tools.join(", ")}
              </p>
              <div className="flex gap-4">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-orange-500 text-white px-4 py-1 rounded text-sm"
                >
                  Live
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-700 text-white px-4 py-1 rounded text-sm"
                >
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default MyProjectSection;
