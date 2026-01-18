import { motion } from "framer-motion";

const ServiceCard = ({ title, desc }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="p-8 rounded-xl shadow-lg border border-gray-200 hover:shadow-2xl transition-shadow duration-300 bg-white"
    >
      <h3 className="text-xl font-semibold text-gray-800 mb-4">{title}</h3>
      <p className="text-gray-500 leading-relaxed">{desc}</p>
    </motion.div>
  );
};

const Services = () => {
  const services = [
    { title: "UI/UX Design", desc: "Crafting modern, intuitive, and user-friendly interfaces." },
    { title: "Web Design", desc: "Responsive, fast-loading, and visually appealing websites." },
    { title: "App Design", desc: "Clean, functional, and engaging mobile app interfaces." },
    { title: "Graphic Design", desc: "Creative visuals and branding that stand out." },
  ];

  return (
    <section className="py-24 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold text-gray-50 mb-4">Our Services</h2>
        <p className="text-gray-100 max-w-xl mx-auto">
          We provide top-notch design solutions tailored to your business needs.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-4 md:px-0">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
};

export default Services;
