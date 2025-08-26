import React from "react";
import { motion } from "framer-motion";

const BlogCard = ({ image, title, description, buttonText, onClick }) => {
  return (
    <motion.div
      onClick={onClick}
      className="max-w-sm w-full bg-[#123075] text-white rounded-lg shadow-md overflow-hidden m-4 cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ scale: 1.05, boxShadow: "0 12px 24px rgba(37, 117, 252, 0.5)" }}
    >
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6 text-center">
        <h2 className="text-xl font-semibold mb-3">{title}</h2>
        <p className="text-sm mb-6 text-gray-200">{description}</p>
        <button className="bg-[#2575FC] hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-full transition duration-300">
          {buttonText}
        </button>
      </div>
    </motion.div>
  );
};

export default BlogCard;
