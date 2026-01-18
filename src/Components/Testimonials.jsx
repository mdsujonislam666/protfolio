import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const testimonialsData = [
  {
    name: "John Doe",
    role: "CEO",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    message:
      "Lorem ipsum dolor sit amet consectetur. In enim cursus odio accumsan. Id leo urna velit neque mattis id tellus arcu condimentum.",
  },
  {
    name: "Jane Smith",
    role: "Designer",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    message:
      "Tristique amet sed massa nibh lectus netus in. Aliquet donec morbi convallis pretium dignissim malesuada commodo ultrices.",
  },
  {
    name: "Mike Johnson",
    role: "Developer",
    image: "https://randomuser.me/api/portraits/men/56.jpg",
    message:
      "In enim cursus odio accumsan. Id leo urna velit neque mattis id tellus arcu condimentum. Aliquet donec morbi convallis pretium.",
  },
  {
    name: "Sara Lee",
    role: "Marketer",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    message:
      "Aliquet donec morbi convallis pretium. Tristique amet sed massa nibh lectus netus in.",
  },
  {
    name: "David Kim",
    role: "Designer",
    image: "https://randomuser.me/api/portraits/men/70.jpg",
    message: "Lorem ipsum dolor sit amet consectetur. In enim cursus odio accumsan.",
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);
  const carouselRef = useRef();

  // Update visible cards based on screen width
  useEffect(() => {
    const updateVisibleCards = () => {
      if (window.innerWidth < 768) setVisibleCards(1);
      else if (window.innerWidth < 1024) setVisibleCards(2);
      else setVisibleCards(3);
    };
    updateVisibleCards();
    window.addEventListener("resize", updateVisibleCards);
    return () => window.removeEventListener("resize", updateVisibleCards);
  }, []);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 5000);
    return () => clearInterval(interval);
  }, [current, visibleCards]);

  const nextTestimonial = () => {
    setCurrent((prev) =>
      prev >= testimonialsData.length - visibleCards ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrent((prev) =>
      prev === 0 ? testimonialsData.length - visibleCards : prev - 1
    );
  };

  const handleDragEnd = (event, info) => {
    if (info.offset.x < -50) nextTestimonial();
    else if (info.offset.x > 50) prevTestimonial();
  };

  return (
    <section className="pt-20 text-white text-center">
      <h2 className="text-3xl font-bold mb-2">Testimonials</h2>
      <p className="text-gray-400 mb-10 max-w-xl mx-auto">
        Lorem ipsum dolor sit amet consectetur. Tristique amet sed massa nibh
        lectus netus in. Aliquet donec morbi convallis pretium
      </p>

      <div className="relative max-w-6xl mx-auto overflow-hidden" ref={carouselRef}>
        {/* Carousel container with swipe/drag */}
        <motion.div
          className="flex gap-6 cursor-grab"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={handleDragEnd}
          animate={{ x: `-${(current * 100) / visibleCards}%` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {testimonialsData.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-white text-gray-900 p-6 rounded-lg shadow-lg flex-shrink-0
                ${visibleCards === 1 ? "w-full" : visibleCards === 2 ? "w-1/2" : "w-1/3"}`}
            >
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full"
                />
                <div className="text-left">
                  <p className="text-gray-500">❝</p>
                  <p>{testimonial.message}</p>
                  <p className="mt-2 font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {testimonialsData.map((_, index) => (
          <button
            key={index}
            aria-current={current === index ? "true" : "false"}
            className={`w-3 h-3 rounded-full ${
              current === index ? "bg-orange-500" : "bg-gray-400"
            }`}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
