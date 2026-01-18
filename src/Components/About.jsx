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

const About = () => {
  return (
    <section className="flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-50  max-w-7xl mx-auto px-4 md:-mt-20 ">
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

      {/* About Text */}
      <div className="flex-1 text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-50">About Me</h2>
        <p className="text-gray-100 mb-6 leading-relaxed">
          I am a passionate designer focused on creating engaging digital experiences. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tristique amet sed massa nibh lectus netus in.
        </p>

        <div className="space-y-4 text-gray-100">
          <SkillBar title="UX" value="90%" />
          <SkillBar title="Website Design" value="85%" />
          <SkillBar title="App Design" value="80%" />
          <SkillBar title="Graphic Design" value="75%" />
        </div>
      </div>
    </section>
  );
};

export default About;
