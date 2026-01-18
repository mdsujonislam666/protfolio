import { useState } from "react";
import { motion } from "framer-motion";
import project1 from "../assets/project1.jpg";
import project2 from "../assets/project2.webp";
import project3 from "../assets/project3.jfif";
import project4 from "../assets/project4.webp";
import project5 from "../assets/project5.jpg";
import project6 from "../assets/project6.jpg";

const allProjects = [
  { id: 1, category: "UI/UX", title: "App Interface", img: project1 },
  { id: 2, category: "Web Design", title: "Corporate Website", img: project2 },
  { id: 3, category: "App Design", title: "Mobile App Design", img: project3 },
  { id: 4, category: "Graphic Design", title: "Branding Kit", img: project4 },
  { id: 5, category: "Web Design", title: "E-commerce Website", img: project5 },
  { id: 6, category: "UI/UX", title: "Dashboard UI", img: project6 },
];

const categories = ["All", "UI/UX", "Web Design", "App Design", "Graphic Design"];

const MyProject = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  // Filter projects based on selected category
  const filteredProjects =
    activeCategory === "All"
      ? allProjects
      : allProjects.filter((project) => project.category === activeCategory);

  return (
    <section className="max-w-7xl mx-auto ">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-50 mb-4">My Projects</h2>
        <p className="text-gray-100 max-w-xl mx-auto">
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
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4 md:px-0">
        {filteredProjects.map((project) => (
          <motion.div
            key={project.id}
            whileHover={{ scale: 1.05 }}
            className="relative rounded-xl overflow-hidden shadow-lg cursor-pointer"
          >
            <img
              src={project.img}
              alt={project.title}
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
              <h3 className="text-white font-semibold text-lg">{project.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default MyProject;
