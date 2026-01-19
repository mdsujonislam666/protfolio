import { RiNextjsFill, RiReactjsLine, RiTailwindCssFill } from "react-icons/ri";
import banner from "../assets/banner.jpg";
import { motion } from "framer-motion";
import { FaCss3Alt, FaHtml5, FaNodeJs } from "react-icons/fa";
import { SiFirebase, SiMongodb } from "react-icons/si";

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
            <SkillBar title="Website Design" value="85%" />
            <SkillBar title="App Design" value="80%" />
            <SkillBar title="Graphic Design" value="75%" />
          </div>

          {/* Additional Info */}
          <div className="grid grid-cols-1 gap-6 text-gray-100">
            <div>
              <h3 className="font-semibold text-lg mb-2 text-blue-500">Education</h3>
              <p className="text-xl font-bold">Diploma in Computer Science & Engineering</p>
              <ul>
                <ol><span className="font-bold text-white">Institute Name:</span> Mangrove institute of science and technology</ol>
                <li><span className=" font-bold">Session:</span>22-23</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2 text-blue-500">Achievements</h3>
              <p>I have completed more than 15+ projects for my skill development.</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2 text-blue-500">Skill's</h3>
              <div className="flex flex-col lg:flex-row gap-3">
              <div className="px-6 py-1 bg-orange-500 w-20 rounded-xl"><RiTailwindCssFill size={25}/></div>
              <div className="px-6 py-1 bg-orange-500 w-20 rounded-xl"><FaHtml5 size={25}/></div>
              <div className="px-6 py-1 bg-orange-500 w-20 rounded-xl"><FaCss3Alt size={25} /></div>
              <div className="px-6 py-1 bg-orange-500 w-20 rounded-xl"><RiReactjsLine size={25}/></div>
              <div className="px-6 py-1 bg-orange-500 w-20 rounded-xl"><FaNodeJs size={25}/></div>
              <div className="px-6 py-1 bg-orange-500 w-20 rounded-xl"><RiNextjsFill size={25}/></div>
              <div className="px-6 py-1 bg-orange-500 w-20 rounded-xl"><SiMongodb size={25}/></div>
              <div className="px-6 py-1 bg-orange-500 w-20 rounded-xl"><SiFirebase size={25}/></div>
              </div>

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
