import React from "react";
import { FaBoxOpen, FaTruckMoving, FaMoneyBillWave } from "react-icons/fa";
import { ArrowRight } from "lucide-react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const steps = [
  {
    id: 1,
    title: "Contact Office",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    icon: <FaBoxOpen className="text-[#E48824] text-5xl md:text-4xl" />,
  },
  {
    id: 2,
    title: "Packing Day",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    icon: <FaTruckMoving className="text-[#E48824] text-5xl md:text-4xl" />,
  },
  {
    id: 3,
    title: "Moving Day",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    icon: <FaMoneyBillWave className="text-[#E48824] text-5xl md:text-4xl" />,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.3,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const ProcessSection = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  React.useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <section className=" py-0 bg-white text-center px-4 md:px-0">
      {/* Heading */}
      <p className="text-indigo-900 font-semibold uppercase">Our Process</p>
      <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-12">How It Works?</h2>

      {/* Stepper */}
      <div
        ref={ref}
        className="relative flex justify-center max-w-6xl mx-auto w-full"
      >
        {/* Horizontal line connecting circles */}
        <div className="hidden md:block absolute top-6 w-full max-w-4xl border-t-2 border-[#E48824] left-1/2 transform -translate-x-1/2 z-0"></div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10 w-full max-w-6xl">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              className="relative text-left md:text-center"
              custom={index}
              initial="hidden"
              animate={controls}
              variants={cardVariants}
              whileHover={{ scale: 1.05, boxShadow: "0 8px 15px rgba(228, 136, 36, 0.3)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {/* Number Circle */}
              <div className="flex justify-center relative">
                <div className="w-14 h-14 rounded-full border-2 border-[#E48824] bg-white flex items-center justify-center text-indigo-900 font-bold text-lg z-10">
                  {step.id.toString().padStart(2, "0")}
                </div>

                {/* Vertical line connecting circle to card */}
                {/* Show vertical line only on mobile, for last step hide it */}
                {index !== steps.length - 1 && (
                  <div className="absolute top-14 left-1/2 transform -translate-x-1/2 w-[2px] h-8 bg-[#E48824] md:hidden"></div>
                )}
              </div>

              {/* Card */}
              <div className="mt-8 border border-[#E48824] rounded-lg p-6 shadow-sm bg-white cursor-pointer">
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-600 mb-6">{step.description}</p>

                {/* Bottom Icons */}
                <div className="flex justify-between items-center">
                  {step.icon}
                  <ArrowRight className="text-[#E48824] w-6 h-6" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
