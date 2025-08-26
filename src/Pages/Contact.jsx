import React from "react";
import Navbar from "../Components/Navbar";
import Truck from "../assets/get_str_img.png";
import Map from "../Components/Map";
import ContactForm from "../Components/ContactForm";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const slideInLeft = {
  hidden: { opacity: 0, x: -100 },
  visible: { opacity: 1, x: 0, transition: { duration: 1, ease: "easeOut" } },
};

const Contact = () => {
  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <div
        className="relative h-[500px] bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/5025667/pexels-photo-5025667.jpeg')`,
        }}
      >
        <div className="absolute inset-0 bg-[#273679]/70" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="absolute inset-0 flex flex-col justify-center items-start px-6 sm:px-10 md:px-36 max-w-[600px]"
        >
          <h1 className="text-white text-4xl sm:text-5xl font-bold mb-4 leading-tight">
            Contact Us
          </h1>
          <p className="text-white text-base sm:text-lg max-w-xl">
            We're here to help with all your moving needs. Reach out to us via phone,
            email or the contact form below.
          </p>
        </motion.div>

        {/* Truck Image */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideInLeft}
          className="absolute -bottom-5 right-5 sm:right-10 md:right-20"
        >
          <img
            src={Truck}
            alt="Truck"
            className="w-[280px] sm:w-[350px] md:w-[450px] rounded-lg drop-shadow-lg"
          />
        </motion.div>
      </div>

      {/* Contact Form + Map Section */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="max-w-6xl mx-auto px-6 py-16"
      >
        <ContactForm />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 rounded-lg overflow-hidden shadow-lg"
        >
          <Map />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Contact;
