import React from "react";
import { motion } from "framer-motion";

const BlogCard = ({ image, title, description, buttonText, onClick, date, author }) => {
  return (
    <motion.div
      onClick={onClick}
      className="bg-[#123075] text-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ 
        scale: 1.02, 
        boxShadow: "0 8px 16px rgba(37, 117, 252, 0.3)",
        y: -3
      }}
    >
      <div className="relative">
        <img src={image} alt={title} className="w-full h-40 sm:h-48 object-cover" />
        <div className="absolute top-3 right-3 bg-[#E48824] text-white text-xs font-bold px-2 py-1 rounded">
          {date}
        </div>
      </div>
      <div className="p-4 sm:p-6">
        <div className="flex items-center mb-3">
          <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold text-xs mr-2">
            {author ? author.charAt(0) : 'A'}
          </div>
          <span className="text-xs text-gray-300">{author || 'Admin'}</span>
        </div>
        <h2 className="text-lg sm:text-xl font-bold mb-3">{title}</h2>
        <p className="text-sm mb-4 sm:mb-6 text-gray-200 line-clamp-3">{description}</p>
        <button className="bg-[#2575FC] hover:bg-blue-600 text-white font-semibold py-2 px-4 sm:px-6 rounded-full transition duration-300 transform hover:scale-105 text-sm">
          {buttonText}
        </button>
      </div>
    </motion.div>
  );
};

export default BlogCard;