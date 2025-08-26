import React from "react";
import { Link } from "react-router-dom";
import { FaUser, FaCalendarAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const blogs = [
  {
    id: 1,
    title: "Waring And Packaging Of Goods",
    date: "April 18, 2022",
    image: "https://images.pexels.com/photos/5025663/pexels-photo-5025663.jpeg",
  },
  {
    id: 2,
    title: "Waring And Packaging Of Goods",
    date: "April 18, 2022",
    image: "https://images.pexels.com/photos/7464368/pexels-photo-7464368.jpeg",
  },
  {
    id: 3,
    title: "Waring And Packaging Of Goods",
    date: "April 18, 2022",
    image: "https://images.pexels.com/photos/7464683/pexels-photo-7464683.jpeg",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const BlogSection = () => {
  return (
    <section className="py-16 bg-white text-center px-4 md:px-0">
      {/* Heading */}
      <p className="text-indigo-900 font-semibold uppercase">Latest News</p>
      <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-12 max-w-4xl mx-auto">
        Want To Learn More About Your Moving Budget
      </h2>

      {/* Blog Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {blogs.map((blog, i) => (
          <motion.div
            key={blog.id}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <Link
              to={`/blogs/${blog.id}`}
              className="group block border border-[#E48824] rounded-lg overflow-hidden shadow-md hover:shadow-xl transition transform hover:-translate-y-2"
            >
              {/* Image + Date Badge */}
              <div className="relative w-full h-[220px] overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute top-3 left-3 bg-[#E48824] text-white font-bold px-3 py-2 rounded shadow">
                  <p className="text-sm leading-tight">
                    18 <br /> Apr
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 text-left">
                {/* Meta info */}
                <div className="flex items-center text-gray-500 text-sm space-x-4 mb-3">
                  <span className="flex items-center gap-1">
                    <FaUser className="text-[#E48824]" /> admin
                  </span>
                  <span className="flex items-center gap-1">
                    <FaCalendarAlt className="text-[#E48824]" /> {blog.date}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold mb-3 group-hover:text-[#E48824] transition">
                  {blog.title}
                </h3>

                {/* Read More */}
                <span className="text-[#E48824] font-medium flex items-center gap-1 hover:underline">
                  Read More →
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
