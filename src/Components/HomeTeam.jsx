import React from "react";
import { FaFacebookF, FaTwitter, FaGooglePlusG, FaInstagram } from "react-icons/fa";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const teamMembers = [
  {
    id: 1,
    name: "Deepika Watson",
    role: "Project Manager",
    image: "https://images.pexels.com/photos/33517669/pexels-photo-33517669.jpeg",
  },
  {
    id: 2,
    name: "Alia Bond",
    role: "Project Manager",
    image: "https://images.pexels.com/photos/31622606/pexels-photo-31622606.jpeg",
  },
  {
    id: 3,
    name: "Hanrry Alax",
    role: "Project Manager",
    image: "https://images.pexels.com/photos/7464709/pexels-photo-7464709.jpeg",
  },
];

// Animation variants for cards
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  },
};

const TeamSection = () => {
  // Use intersection observer to trigger animations on scroll
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  React.useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <section className="py-16 bg-white text-center px-4 sm:px-6 lg:px-8">
      {/* Heading */}
      <p className="text-indigo-900 font-semibold uppercase tracking-wider">Our Team</p>
      <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-12 max-w-3xl mx-auto">
        Our Dedicated Team
      </h2>

      {/* Team Grid */}
      <div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
      >
        {teamMembers.map((member, idx) => (
          <motion.div
            key={member.id}
            className="relative group border border-[#E48824] rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-transform transform cursor-pointer"
            variants={cardVariants}
            initial="hidden"
            animate={controls}
            transition={{ delay: idx * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            {/* Image */}
            <div className="relative w-full h-[320px] sm:h-[350px] overflow-hidden rounded-t-lg">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover"
              />

              {/* Overlay */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#E48824]/90 via-[#E48824]/60 to-transparent
                              translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out flex items-end justify-center rounded-t-lg"
              >
                {/* Social Links */}
                <div className="flex space-x-4 mb-6">
                  {[FaFacebookF, FaTwitter, FaGooglePlusG, FaInstagram].map(
                    (Icon, i) => (
                      <a
                        key={i}
                        href="#"
                        className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center
                                   text-white hover:bg-white hover:text-[#E48824] transform hover:scale-110 transition"
                        aria-label="social media link"
                      >
                        <Icon size={18} />
                      </a>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-5 text-center">
              <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
              <p className="text-gray-600">{member.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
