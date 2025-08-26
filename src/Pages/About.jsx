import React from "react";
import Navbar from "../Components/Navbar";
import HomeForm from "../Components/HomeForm";
import HomeWork from "../Components/HomeWork";
import AboutCards from "../Components/AboutSection";
import Truck from "../assets/get_str_img.png";
import HomeTeam from "../Components/HomeTeam";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const About = () => {
  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <div
        className="relative h-[600px] md:h-[550px] sm:h-[400px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/5025667/pexels-photo-5025667.jpeg')`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-[#273679]/80" />

        {/* Heading */}
        <div className="absolute inset-0 flex flex-col md:flex-row items-center md:items-end justify-center md:justify-start px-6 md:px-36 pb-20 md:pb-32 space-y-6 md:space-y-0">
          <motion.h1
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-white text-4xl sm:text-5xl md:text-6xl font-bold max-w-lg text-center md:text-left leading-tight"
          >
            About Us
          </motion.h1>
        </div>

        {/* Truck Animation */}
        <motion.div
          initial={{ x: "-200%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute bottom-10 md:bottom-16 right-4 md:right-36 w-[250px] sm:w-[350px] md:w-[400px]"
        >
          <img src={Truck} alt="Packy Truck" className="w-full object-contain" />
        </motion.div>
      </div>

      {/* Sections with fade-in on scroll */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        className="max-w-7xl mx-auto px-6 py-12"
      >
        <HomeForm />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        className="max-w-7xl mx-auto px-6 py-12"
      >
        <HomeWork />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        className="max-w-7xl mx-auto px-6 py-12"
      >
        <AboutCards />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        className="max-w-7xl mx-auto px-6 py-12"
      >
        <HomeTeam />
      </motion.div>
    </div>
  );
};

export default About;
