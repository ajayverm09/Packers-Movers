import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const fadeInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const QuoteSection = () => {
  return (
    <section className="relative bg-[#273679] text-white rounded-lg overflow-hidden max-w-7xl mx-auto my-12 px-4 md:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
        
        {/* Left: Form */}
        <motion.div
          className="p-6 md:p-10 min-h-[520px] flex flex-col justify-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInLeft}
        >
          <h2 className="text-3xl font-bold mb-8">Get A Free Quote</h2>

          <form className="bg-white rounded-bl-2xl shadow-lg p-6 md:p-8 text-gray-700 space-y-6">
            {/* Row 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <select className="border p-3 outline-0 focus:border-blue-500 focus:border rounded-md text-lg w-full">
                <option>Move From</option>
              </select>
              <select className="border p-3 outline-0 focus:border-blue-500 focus:border rounded-md text-lg w-full">
                <option>Move To</option>
              </select>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <input
                type="text"
                placeholder="Phone Number"
                className="border p-3 outline-0 focus:border-blue-500 focus:border rounded-md text-lg w-full"
              />
              <input
                type="email"
                placeholder="Email"
                className="border p-3 outline-0 focus:border-blue-500 focus:border rounded-md text-lg w-full"
              />
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <input
                type="date"
                className="border outline-0 focus:border-blue-500 focus:border p-3 rounded-md text-lg w-full"
              />
              <input
                type="time"
                className="border outline-0 focus:border-blue-500 focus:border p-3 rounded-md text-lg w-full"
              />
            </div>

            {/* Message */}
            <textarea
              placeholder="Message"
              rows="4"
              className="border p-3 outline-0 focus:border-blue-500 focus:border rounded-md text-lg w-full"
            ></textarea>

            {/* Submit */}
            <button className="bg-orange-500 text-white text-lg font-semibold px-8 py-3 rounded-bl-2xl shadow-md hover:bg-[#273679] transition w-full sm:w-auto">
              Get A Quote
            </button>
          </form>
        </motion.div>

        {/* Right: Image */}
        <motion.div
          className="relative flex justify-center items-end mt-8 md:mt-0"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInRight}
        >
          <img
            src="https://www.assureshift.in/sites/default/files/images/content-images/assureshift-packers-movers-service-agent.png"
            alt="Worker"
            className="object-contain max-h-[400px] md:max-h-[520px]"
          />

          {/* Orange small card */}
          <div className="absolute bottom-6 left-6 bg-orange-500 text-white px-6 py-4 rounded-bl-2xl shadow-md flex items-center gap-3 cursor-pointer select-none">
            <span className="font-semibold">How Can We Help You</span>
            <ArrowRight className="w-5 h-5 hover:text-[#273679] transition" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default QuoteSection;
