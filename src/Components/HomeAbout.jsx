import React from "react";
import { ClipboardList, Headphones } from "lucide-react";
import { motion } from "framer-motion";
import image from "../assets/about_section_img.jpg";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const HomeAbout = () => {
  return (
    <section className="mt-10 bg-white relative flex justify-center px-4 md:px-0">
      {/* Container: stack on mobile, side by side on md+ */}
      <div className="max-w-[1100px] w-full flex flex-col md:flex-row relative">

        {/* Left Content */}
        <motion.div
          className="bg-[#1E3A8A] text-white mt-5 rounded-bl-4xl md:px-16 flex flex-col justify-center h-auto md:h-[700px] flex-1 md:basis-1/2 p-6 md:p-0"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <p className="text-orange-400 font-semibold uppercase mb-3 text-lg">
            About Us
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-snug mb-8">
            Safely Moving Your <br /> Valuable Products
          </h2>
          <p className="text-gray-200 mb-10 text-base sm:text-lg leading-relaxed max-w-xl">
            Lorem Ipsum is simply dummy text of the printing and typesetting 
            industry. Lorem Ipsum has been the industry's standard dummy text 
            ever since the 1500s, when an unknown printer.
          </p>

          {/* Features */}
          <div className="space-y-8 mb-10 w-full max-w-md">
            <div className="flex items-center gap-5">
              <div className="bg-white text-orange-500 p-4 rounded-md flex-shrink-0">
                <ClipboardList size={32} />
              </div>
              <div>
                <h4 className="font-semibold text-3xl sm:text-4xl">Free Estimate</h4>
                <p className="text-gray-200 text-sm sm:text-base">
                  Lorem Ipsum is simply dummy text.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="bg-white text-orange-500 p-4 rounded-md flex-shrink-0">
                <Headphones size={32} />
              </div>
              <div>
                <h4 className="font-semibold text-3xl sm:text-4xl">24/7 Services</h4>
                <p className="text-gray-200 text-sm sm:text-base">
                  Lorem Ipsum is simply dummy text.
                </p>
              </div>
            </div>
          </div>

          {/* Button */}
          <button className="bg-orange-500 hover:bg-orange-600 transition px-8 w-44 py-4 rounded-bl-lg font-semibold shadow-md text-lg">
            Get A Quote
          </button>
        </motion.div>

        {/* Right Image */}
        <motion.div
          className="relative md:basis-1/2 flex justify-center items-center mt-8 md:mt-0 md:ml-10"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <img
            src={image}
            alt="Moving Service"
            className="w-full max-w-md md:max-w-none h-[300px] md:h-[440px] object-cover rounded-bl-4xl shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HomeAbout;
