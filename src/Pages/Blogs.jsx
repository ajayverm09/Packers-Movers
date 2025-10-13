import React from "react";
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
  const navigate = useNavigate();

  // Reverse blogs to show newest first
  const reversedBlogs = [...BlogData].reverse();
  
  // Featured blog (first blog)
  const featuredBlog = reversedBlogs[0];
  
  // Recent blogs (next 3 blogs)
  const recentBlogs = reversedBlogs.slice(1, 4);

  const goToBlogDetail = (id) => navigate(`/blogs/${id}`);

  return (
    <div className="bg-gray-50">
      <Navbar />
      <BlogHero />
      
      {/* Featured Blog Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-[#E48824]"
        >
          Featured Blog
        </motion.h2>
        
        {featuredBlog && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden mb-8 sm:mb-12"
            onClick={() => goToBlogDetail(featuredBlog.id)}
          >
            <div className="md:flex">
              <div className="md:w-2/3">
                <img 
                  src={featuredBlog.image} 
                  alt={featuredBlog.title} 
                  className="w-full h-48 sm:h-64 md:h-full object-cover" 
                />
              </div>
              <div className="md:w-1/3 p-4 sm:p-6 md:p-8 bg-[#123075] text-white">
                <div className="flex items-center mb-3 sm:mb-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold mr-2 sm:mr-3">
                    {featuredBlog.author ? featuredBlog.author.charAt(0) : 'A'}
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-semibold">{featuredBlog.author || 'Admin'}</p>
                    <p className="text-xs text-gray-300">{featuredBlog.date}</p>
                  </div>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">{featuredBlog.title}</h3>
                <p className="text-sm text-gray-200 mb-4 sm:mb-6 line-clamp-3 sm:line-clamp-4">{featuredBlog.description}</p>
                <button className="bg-[#E48824] hover:bg-orange-600 text-white font-semibold py-2 px-4 sm:px-6 rounded-full transition duration-300 text-sm sm:text-base">
                  Read Full Article
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

          {/* Recent Blogs */}
          <section className="lg:w-1/3">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-2xl sm:text-3xl font-semibold mb-4 sm:mb-6 text-[#E48824]"
            >
              Recent Blogs
            </motion.h2>

            <div className="flex flex-col gap-3 sm:gap-4">
              {recentBlogs.map((blog) => (
                <motion.div
                  key={blog.id}
                  onClick={() => goToBlogDetail(blog.id)}
                  initial={{ opacity: 0, x: -20 }}
                  whileHover={{ scale: 1.02 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="flex items-start gap-3 sm:gap-4 bg-[#123075] text-white rounded-lg shadow-md p-3 sm:p-4 cursor-pointer hover:shadow-xl transition-all duration-300"
                >
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-md flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-center mb-1 sm:mb-2">
                      <span className="text-xs bg-[#E48824] px-2 py-1 rounded">
                        {blog.date}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-md font-semibold hover:text-[#2575FC] transition-colors line-clamp-2">
                      {blog.title}
                    </h3>
                    <p className="text-xs text-gray-300 mt-1 line-clamp-2">
                      {blog.description}
                    </p>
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
              className="text-2xl sm:text-3xl font-semibold mb-4 sm:mb-6 text-[#E48824]"
            >
              All Blogs
            </motion.h2>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 justify-items-center sm:justify-items-start"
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
              {reversedBlogs.length > 0 ? (
                reversedBlogs.map((blog) => (
                  <motion.div
                    key={blog.id}
                    variants={fadeUp}
                    className="cursor-pointer w-full max-w-sm sm:max-w-none"
                    onClick={() => goToBlogDetail(blog.id)}
                  >
                    <BlogCard
                      image={blog.image}
                      title={blog.title}
                      description={blog.description}
                      buttonText="Read More"
                      date={blog.date}
                      author={blog.author}
                    />
                  </motion.div>
                ))
              ) : (
                <div className="col-span-2 text-center py-8 sm:py-12">
                  <p className="text-gray-500 text-base sm:text-lg">No blogs found</p>
                </div>
              )}
            </motion.div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Blogs;