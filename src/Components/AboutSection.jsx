import banner from "../assets/banner.jpg";
import { motion } from "framer-motion";

const SkillBar = ({ title, value }) => {
  return (
    <div>
      <p className="text-sm font-medium mb-1">{title}</p>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-orange-500 h-2 rounded-full transition-all duration-500"
          style={{ width: value }}
        />
      </div>
    </div>
  );
};

const AboutSection = () => {
  return (
    <div className="bg-[#1E1E1E] ">

      <section className="flex flex-col md:flex-row items-center md:items-center gap-50 max-w-7xl mx-auto px-4 mt-18 p-8 rounded-lg shadow-lg">
   
        {/* About Text */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-50">About Me</h2>
          <p className="text-gray-100 mb-6 leading-relaxed">
            I am a passionate designer focused on creating engaging digital experiences.
            I specialize in UX, web, and app design, with a strong background in graphic design.
            My goal is to craft interfaces that are visually appealing and user-friendly.
          </p>

          {/* Skills */}
          <div className="space-y-4 mb-6 text-gray-100">
            <SkillBar title="UX" value="90%" />
            <SkillBar title="Website Design" value="85%" />
            <SkillBar title="App Design" value="80%" />
            <SkillBar title="Graphic Design" value="75%" />
          </div>

          {/* Additional Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-100">
            <div>
              <h3 className="font-semibold text-lg mb-2">Experience</h3>
              <p>5+ years working in digital design and front-end development.</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Education</h3>
              <p>Diploma in Engineering and specialized courses in UI/UX design.</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Achievements</h3>
              <p>Designed 20+ projects for clients worldwide with high satisfaction.</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Tools</h3>
              <p>Figma, Adobe XD, Photoshop, Illustrator, React.js, Tailwind CSS.</p>
            </div>
          </div>
        </div>
        
           {/* Profile Image */}
        <div className="flex justify-center md:flex-shrink-0">
          <motion.img
            src={banner}
            alt="Profile"
            className="w-64 h-64 md:w-90 md:h-90 object-cover border-4 border-orange-500 rounded-full"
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
        </div>
      </section>
    </div>

  );
};

export default AboutSection;
