import React from "react";
import { ArrowRight } from "lucide-react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

import img1 from "../assets/service_img1.png";
import img2 from "../assets/service_img2.png";
import img3 from "../assets/service_img3.png";
import img4 from "../assets/service_img4.png";
import img5 from "../assets/service_img5.png";
import img6 from "../assets/service_img6.png";

const services = [
  {
    title: "Residential Packaging",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    logo: img1,
  },
  {
    title: "Commercial Movers",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    logo: img2,
  },
  {
    title: "Furniture Rebinding",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    logo: img3,
  },
  {
    title: "Furniture Recycling",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    logo: img4,
  },
  {
    title: "Residential Movers",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    logo: img5,
  },
  {
    title: "Commercial Storage",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    logo: img6,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const Services = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  React.useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <section className="py-16 bg-white">
      {/* Heading */}
      <div className="text-center mb-12 px-4 md:px-0">
        <p className="text-sm font-semibold text-indigo-700 tracking-wider uppercase">
          OUR SERVICES
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight max-w-3xl mx-auto">
          We Provide World Class Logistic <br /> Services
        </h2>
      </div>

      {/* Services grid */}
      <div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4 md:px-0"
      >
        {services.map((service, index) => (
          <motion.div
            key={index}
            custom={index}
            initial="hidden"
            animate={controls}
            variants={cardVariants}
            whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(230, 144, 52, 0.4)" }}
            className="border border-[#E69034] rounded-bl-2xl p-6 flex flex-col justify-between cursor-pointer bg-white transition-shadow duration-300"
          >
            <div>
              <h3 className="text-lg font-bold mb-2 text-gray-900">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm">{service.desc}</p>
            </div>

            {/* Logo + Arrow under text */}
            <div className="mt-6 flex items-center justify-between text-[#E69034]">
              <img
                src={service.logo}
                alt={service.title}
                className="w-10 h-10 object-contain"
              />
              <motion.div
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <ArrowRight className="w-6 h-6" />
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
