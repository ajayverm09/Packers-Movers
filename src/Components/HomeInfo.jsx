import React from "react";
import { ArrowRight } from "lucide-react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const InfoBox = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  React.useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.25,
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const boxVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={controls}
      className="flex flex-col md:flex-row max-w-5xl mt-10 mx-auto gap-4 px-4"
    >
      {/* Left orange box */}
      <motion.div
        variants={boxVariants}
        whileHover={{ scale: 1.05 }}
        className="bg-orange-500 text-white flex items-center rounded-bl-xl justify-between px-6 py-8 md:w-1/3 cursor-pointer group shadow-lg"
      >
        <div>
          <h3 className="text-2xl md:text-3xl font-bold leading-snug">
            Track Your <br /> Shipment
          </h3>
        </div>
        {/* Arrow → turns blue on hover */}
        <ArrowRight className="text-white text-4xl transition-colors duration-300 group-hover:text-blue-800" />
      </motion.div>

      {/* Right side (Email + Phone) */}
      <motion.div
        variants={boxVariants}
        className="flex flex-col md:flex-row flex-1 bg-white rounded-bl-xl shadow-lg"
      >
        {/* Email box */}
        <div className="px-6 py-8 w-full md:w-1/2 border-b md:border-b-0 md:border-r border-gray-200">
          <h4 className="font-semibold text-3xl md:text-4xl mb-2">Email</h4>
          <div className="flex items-center gap-3 text-gray-600 text-lg md:text-base">
            <span role="img" aria-label="email">
              📧
            </span>
            <p>envato@email.com</p>
          </div>
        </div>

        {/* Phone box */}
        <div className="px-6 py-8 w-full md:w-1/2">
          <h4 className="font-semibold text-3xl md:text-4xl mb-2">Phone</h4>
          <div className="flex items-center gap-3 text-gray-600 text-lg md:text-base">
            <span role="img" aria-label="phone">
              📞
            </span>
            <p>(01)23 456 789</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default InfoBox;
