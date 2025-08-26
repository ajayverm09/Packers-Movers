import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const ProjectSection = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  React.useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="flex flex-col mb-20 items-center bg-white">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        className="relative w-full h-[400px] md:h-[500px] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `url(https://template-kit.evonicmedia.com/layout5/wp-content/uploads/2022/04/project_img_07.jpg)`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-blue-900 bg-opacity-80"></div>

        {/* Content wrapper */}
        <div className="relative z-10 flex flex-col md:flex-row w-full h-full px-6 md:px-12 py-10 gap-10 md:gap-20 max-w-7xl">
          {/* Text content */}
          <div className="md:w-2/3 flex flex-col justify-center text-center md:text-left">
            <p className="text-white text-sm uppercase mb-2 tracking-widest">
              Our Projects
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
              You Move On, While We Move Out!
            </h1>
            <p className="text-white text-base md:text-lg mb-6 max-w-lg mx-auto md:mx-0">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-orange-500 text-white px-6 py-3 rounded-bl-md text-base w-48 mx-auto md:mx-0 hover:bg-[#273679] transition"
            >
              Click Here
            </motion.button>
          </div>

          {/* Slider */}
          <div className="md:w-1/3 w-full h-[300px] md:h-full rounded-bl-3xl overflow-hidden shadow-lg">
            <Swiper
              loop={true}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              modules={[Autoplay]}
              className="w-full h-full rounded-bl-3xl"
              grabCursor={true}
            >
              {[1, 2].map((i) => (
                <SwiperSlide key={i}>
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    src={
                      i === 1
                        ? "https://images.pexels.com/photos/5025667/pexels-photo-5025667.jpeg"
                        : "https://images.pexels.com/photos/20706509/pexels-photo-20706509.jpeg"
                    }
                    alt={`Slide ${i}`}
                    className="w-full h-full object-cover rounded-bl-3xl"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ProjectSection;
