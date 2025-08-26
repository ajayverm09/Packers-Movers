import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BlogData from "../Components/BlogsData";
import BlogCard from '../Components/BlogCard';
import Navbar from "../Components/Navbar";
import { motion } from "framer-motion";
import BlogHero from "./BlogHero";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Blogs = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 4;
  const navigate = useNavigate();

  const reversedBlogs = [...BlogData].reverse();
  const recentBlogs = reversedBlogs.slice(0, 4);
  const paginatedBlogs = reversedBlogs.slice(4);

  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const currentBlogs = paginatedBlogs.slice(indexOfFirstBlog, indexOfLastBlog);
  const totalPages = Math.ceil(paginatedBlogs.length / blogsPerPage);

  const goToPage = (pageNumber) => setCurrentPage(pageNumber);
  const goToBlogDetail = (id) => navigate(`/blogs/${id}`);

  return (
    <div>
      <Navbar />
      <BlogHero/>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Recent Blogs */}
          <section className="lg:w-1/3">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-3xl font-semibold mb-6 text-[#E48824]"
            >
              Recent Blogs
            </motion.h2>

            <div className="flex flex-col gap-4">
              {recentBlogs.map((blog) => (
                <motion.div
                  key={blog.id}
                  onClick={() => goToBlogDetail(blog.id)}
                  initial={{ opacity: 0, x: -20 }}
                  whileHover={{ scale: 1.03 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="flex items-center gap-4 bg-[#123075] text-white rounded-lg shadow-md p-3 cursor-pointer hover:shadow-xl transition-shadow"
                >
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-20 h-16 object-cover rounded-md flex-shrink-0"
                  />
                  <div>
                    <h3 className="text-md font-semibold hover:text-[#2575FC] transition-colors">
                      {blog.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* All Blogs */}
          <section className="lg:w-2/3">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-3xl font-semibold mb-6 text-[#E48824]"
            >
              All Blogs
            </motion.h2>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.15,
                  },
                },
              }}
            >
              {currentBlogs.map((blog) => (
                <motion.div
                  key={blog.id}
                  variants={fadeUp}
                  whileHover={{ scale: 1.05 }}
                  className="cursor-pointer"
                  onClick={() => goToBlogDetail(blog.id)}
                >
                  <BlogCard
                    image={blog.image}
                    title={blog.title}
                    description={blog.description}
                    buttonText="Read More"
                  />
                </motion.div>
              ))}
            </motion.div>

            {/* Pagination */}
            <div className="flex justify-center mt-8 space-x-3 flex-wrap gap-2">
              {Array.from({ length: totalPages }, (_, index) => (
                <motion.button
                  key={index + 1}
                  onClick={() => goToPage(index + 1)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-5 py-2 rounded font-medium focus:outline-none focus:ring-2 focus:ring-[#E48824] transition
                    ${
                      currentPage === index + 1
                        ? "bg-[#E48824] text-white"
                        : "bg-orange-100 text-[#E48824]"
                    }`}
                >
                  {index + 1}
                </motion.button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Blogs;
