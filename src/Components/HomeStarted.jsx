import React from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Truck from "../assets/get_str_img.png";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const textVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const imageVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const GetStarted = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });

  React.useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <section
      ref={ref}
      className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-10 md:gap-20"
    >
      <motion.div
        className="md:w-1/2"
        initial="hidden"
        animate={controls}
        variants={textVariants}
      >
        <p className="text-xl text-blue-900 uppercase mb-2 tracking-widest font-semibold">
          GET STARTED
        </p>
        <h2 className="text-4xl font-bold max-w-lg leading-tight mb-6 text-gray-900">
          Ready To Get Moving? <br /> Get Your Free Quote
        </h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-orange-500 text-white px-6 py-3 rounded hover:bg-orange-600 transition"
        >
          Contact Us
        </motion.button>
      </motion.div>

      <motion.div
        className="md:w-1/2 flex justify-center"
        initial="hidden"
        animate={controls}
        variants={imageVariants}
      >
        <motion.img
          src={Truck}
          alt="Packy Truck"
          className="w-full max-w-md md:max-w-lg object-contain cursor-pointer"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        />
      </motion.div>
    </section>
  );
};

export default GetStarted;
