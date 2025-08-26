import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import BlogData from "../Components/BlogsData";
import Navbar from "../Components/Navbar";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const SingleBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const blog = BlogData.find((b) => b.id === parseInt(id));

  if (!blog)
    return (
      <p className="text-center mt-20 text-[#E48824] font-semibold text-lg">
        Blog not found.
      </p>
    );

  return (
    <div>
      <Navbar />
      <motion.div
        className="max-w-4xl mx-auto px-6 py-12 mt-10 bg-[#123075] rounded-bl-2xl shadow-lg text-white"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        <button
          onClick={() => navigate("/blogs")}
          className="mb-6 text-lg sm:text-xl text-[#E48824] hover:underline transition"
        >
          &larr; Back to Blogs List
        </button>

        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-64 sm:h-80 md:h-96 object-cover rounded-bl-2xl mb-6 shadow-md"
        />

        <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-[#E48824] leading-tight">
          {blog.title}
        </h1>

        <h3 className="text-sm sm:text-base italic text-[#E48824] mb-6">
          Written by <span className="font-semibold">Jane Doe</span>
        </h3>

        <p className="text-gray-200 leading-relaxed text-sm sm:text-base whitespace-pre-line">
          {blog.description}
        </p>
      </motion.div>
    </div>
  );
};

export default SingleBlog;
