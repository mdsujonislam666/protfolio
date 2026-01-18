import banner from "../assets/banner.jpg";
import { motion } from "framer-motion";
import About from "./About";
import Services from "./Services";
import MyProject from "./MyProject";
import Testimonials from "./Testimonials";
import Contact from "./Contact";

const HeroSection = () => {
  return (
    <div>
      <section
        id="home"
        className="min-h-screen flex items-center px-4"
      >
        <div className="grid md:grid-cols-2 items-center gap-1 max-w-7xl mx-auto w-full">

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-orange-500 font-medium mb-3">
              Hi I’m
            </p>

            <h1 className="text-[42px] leading-[52px] font-bold text-white">
              MD Shoayeb Islam <br />
              <span className="text-orange-500">Frontend</span> Developer
            </h1>

            <p className="text-gray-300 mt-4 max-w-md">
              I design clean, user-focused interfaces with a strong
              emphasis on usability and modern aesthetics.
            </p>

            <button className="mt-8 bg-orange-500 text-white px-7 py-3 rounded-md text-sm">
              Hire Me
            </button>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <motion.img
              src={banner}
              alt="Profile"
              className="w-64 h-64 md:w-90 md:h-90 object-cover border-4 border-orange-500"
              initial={{
                borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
              }}
              whileHover={{
                borderRadius: "40% 60% 70% 30% / 50% 60% 40% 50%",
                boxShadow: "0 0 35px rgba(255, 165, 0, 0.8)",
                scale: 1.05,
              }}
              transition={{
                duration: 0.6,
                ease: "easeInOut",
              }}
            />
          </motion.div>

        </div>
      </section>

      <About />
      <Services />
      <MyProject />
      <Testimonials />
      <Contact />
    </div>
  );
};

export default HeroSection;
