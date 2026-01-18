import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="min-h-screen bg-[#1E1E1E] flex items-center justify-center px-4 py-20">
      <div className="max-w-5xl w-full grid md:grid-cols-2 rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl bg-white/5 border border-white/10">

        {/* LEFT INFO CARD */}
        <div className="p-10 text-white flex flex-col justify-between bg-gradient-to-br from-[#0b3c49] to-[#062a33]">
          <div>
            <h2 className="text-3xl font-semibold leading-snug">
              Have a project idea?
              Let’s build it together.
            </h2>

            <div className="mt-10 space-y-5 text-gray-200 text-sm">
              <div className="flex items-center gap-4">
                <Mail size={18} className="text-cyan-400" />
                <span>mdsujon.islam21161@gmail.com</span>
              </div>

              <div className="flex items-center gap-4">
                <Phone size={18} className="text-cyan-400" />
                <span>+880 1601672349</span>
              </div>

              <div className="flex items-center gap-4">
                <MapPin size={18} className="text-cyan-400" />
                <span>Kushtia, Khulna</span>
              </div>
            </div>
          </div>

          <div className="flex gap-6 mt-10 text-gray-300 text-sm">
            <a href="" className="hover:text-white cursor-pointer">LinkedIn</a>
            <span className="hover:text-white cursor-pointer">FaceBook</span>
            <span className="hover:text-white cursor-pointer">Github</span>
          </div>
        </div>

        {/* RIGHT FORM CARD */}
        <div className="p-10 bg-[#111111]/80 backdrop-blur-md text-white">
          <form onSubmit={handleSubmit} className="space-y-8">

            <div>
              <label className="text-xs uppercase tracking-wide text-gray-400">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Smith"
                className="w-full bg-transparent border-b border-gray-600 focus:border-cyan-400 outline-none py-3 text-sm placeholder-gray-500"
                required
              />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wide text-gray-400">
                Your Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="hello@email.com"
                className="w-full bg-transparent border-b border-gray-600 focus:border-cyan-400 outline-none py-3 text-sm placeholder-gray-500"
                required
              />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wide text-gray-400">
                Your Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                placeholder="Type your message here..."
                className="w-full bg-transparent border-b border-gray-600 focus:border-cyan-400 outline-none py-3 text-sm resize-none placeholder-gray-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-cyan-500 hover:bg-cyan-600 transition py-3 rounded-full font-medium text-sm"
            >
              Send Message
            </button>

          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
