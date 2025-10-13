import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import "swiper/css";
import "swiper/css/pagination";
import Navbar from "../Components/Navbar";

const slides = [
  {
    id: 1,
    title: "Making Your Move Fast And Organized",
    subtitle: "need to move?",
    text: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium.",
    button: "Get Started",
    bg: "https://images.pexels.com/photos/7464266/pexels-photo-7464266.jpeg",
  },
  {
    id: 2,
    title: "Reliable Moving Services For You",
    subtitle: "trust the experts",
    text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    button: "Get Started",
    bg: "https://images.pexels.com/photos/5025669/pexels-photo-5025669.jpeg",
  },
  {
    id: 3,
    title: "We Make Relocation Easy",
    subtitle: "moving made simple",
    text: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.",
    button: "Get Started",
    bg: "https://images.pexels.com/photos/5025663/pexels-photo-5025663.jpeg",
  },
];

const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  exit: { opacity: 0, y: -30, transition: { duration: 0.5, ease: "easeIn" } },
};

const HeroSlider = () => {
  const [activeIndex, setActiveIndex] = React.useState(0);

  return (
    <div className="relative overflow-hidden w-full h-[60vh] md:h-[90vh]">
      {/* Navbar positioned 10px from top */}
      <div className="absolute top-[10px] left-0 w-full z-20 px-4 md:px-8">
        <Navbar />
      </div>

      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{
          el: ".custom-pagination",
          clickable: true,
          bulletClass:
            "swiper-pagination-bullet block !w-8 !h-1 !bg-white !opacity-50 rounded transition-all",
          bulletActiveClass: "!bg-orange-500 !opacity-100 !w-10",
        }}
        loop={true}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="h-full"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={slide.id}>
            <div
              className="w-full h-full bg-cover bg-center flex items-center justify-center text-center text-white relative"
              style={{ backgroundImage: `url(${slide.bg})` }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-blue-900/70"></div>

              {/* Content */}
              <AnimatePresence mode="wait">
                {activeIndex === idx && (
                  <motion.div
                    key={slide.id}
                    className="relative z-10 mt-8 max-w-3xl px-6 md:px-0"
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={textVariants}
                  >
                    <p className="text-base md:text-lg font-semibold mb-2 uppercase tracking-wide text-orange-400">
                      {slide.subtitle}
                    </p>
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight mb-4 drop-shadow-lg">
                      {slide.title}
                    </h1>
                    <p className="text-base md:text-lg mb-6 drop-shadow-md">
                      {slide.text}
                    </p>
                    <button
                      className="bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-300 text-white px-6 py-3 rounded-md transition shadow-lg"
                      aria-label={slide.button}
                    >
                      {slide.button}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom pagination container (lines) */}
      <div className="custom-pagination absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2 z-20"></div>
    </div>
  );
};

export default HeroSlider;
