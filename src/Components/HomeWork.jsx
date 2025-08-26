import React, { useEffect, useRef } from "react";
import { Lightbulb, Smartphone, ThumbsUp, Share2 } from "lucide-react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useInView,
} from "framer-motion";
import packy from "../assets/our_work_img.png";

const Counter = ({ target }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(
    count,
    (latest) => Intl.NumberFormat().format(Math.floor(latest)) // add commas
  );

  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      const controls = animate(count, target, {
        duration: 2,
        ease: "easeOut",
      });
      return controls.stop;
    }
  }, [inView, target, count]);

  return (
    <motion.span ref={ref} aria-live="polite" aria-atomic="true">
      {rounded}
    </motion.span>
  );
};

const stats = [
  {
    id: 1,
    icon: <Lightbulb className="w-10 h-10 text-[#E69034]" />,
    value: 12000,
    label: "SATISFIED CLIENTS",
  },
  {
    id: 2,
    icon: <Smartphone className="w-10 h-10 text-[#E69034]" />,
    value: 96000,
    label: "PACKAGES DELIVERED",
  },
  {
    id: 3,
    icon: <ThumbsUp className="w-10 h-10 text-[#E69034]" />,
    value: 1500,
    label: "EXPERIENCED TEAM",
  },
  {
    id: 4,
    icon: <Share2 className="w-10 h-10 text-[#E69034]" />,
    value: 60,
    label: "BRANCHES",
  },
];

// Motion variants
const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

const WorkSection = () => {
  const imageRef = useRef(null);
  const imageInView = useInView(imageRef, { once: true, margin: "-100px" });

  return (
    <section className="bg-gray-50 py-16 px-6 md:px-12 lg:px-20">
      {/* Main Title Centered */}
      <div className="text-start mb-12 max-w-4xl">
        <p className="text-[#2B3775] text-4xl md:text-6xl mb-2 font-semibold">
          OUR WORK
        </p>
        <h2 className="text-2xl md:text-3xl text-[#E69034] font-bold leading-snug">
          We Create A Honest, Hassle-Free And <br />
          Quality Moving Experience
        </h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Side - Truck Image with animation */}
        <motion.div
          ref={imageRef}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={imageInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex justify-center"
        >
          <img
            src={packy}
            alt="Packy Truck"
            className="w-full max-w-3xl h-auto object-contain rounded-lg shadow-lg"
          />
        </motion.div>

        {/* Right Side - Stats with staggered animations */}
        <div className="grid grid-cols-2 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              className="border border-orange-400 p-6 rounded-bl-2xl shadow-sm flex flex-col items-center text-center bg-white"
              custom={index}
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {stat.icon}
              <h3 className="text-2xl font-bold mt-3 text-gray-900">
                <Counter target={stat.value} />
                {stat.id === 4 ? "+" : ""}
              </h3>
              <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
