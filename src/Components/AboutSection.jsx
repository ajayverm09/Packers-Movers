import React from "react";
import { Lightbulb, Target, Users, Briefcase, Globe, Heart } from "lucide-react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const AboutCards = () => {
  const cards = [
    {
      title: "Vision",
      icon: <Lightbulb className="w-10 h-10 text-[#E69034]" />,
      description:
        "We envision a world empowered by innovation and thoughtful design that simplifies life.",
    },
    {
      title: "Mission",
      icon: <Target className="w-10 h-10 text-[#E69034]" />,
      description:
        "Our mission is to deliver exceptional solutions that drive impact and meaningful results.",
    },
    {
      title: "Teamwork",
      icon: <Users className="w-10 h-10 text-[#E69034]" />,
      description:
        "We believe in collaboration and the strength of unified effort to achieve greatness.",
    },
    {
      title: "Professionalism",
      icon: <Briefcase className="w-10 h-10 text-[#E69034]" />,
      description:
        "We maintain the highest standards of professionalism in everything we do.",
    },
    {
      title: "Global Reach",
      icon: <Globe className="w-10 h-10 text-[#E69034]" />,
      description:
        "Our services span across borders, making a difference worldwide.",
    },
    {
      title: "Passion",
      icon: <Heart className="w-10 h-10 text-[#E69034]" />,
      description:
        "Passion drives us to go above and beyond for every client and project.",
    },
  ];

  return (
    <div className="py-16 px-4 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold text-[#2B3775] underline text-center mb-12">
        About Us
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {cards.map((card, index) => (
          <AnimatedCard key={index} card={card} />
        ))}
      </div>
    </div>
  );
};

const AnimatedCard = ({ card }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  React.useEffect(() => {
    if (inView) {
      controls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" },
      });
    }
  }, [controls, inView]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={controls}
      whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(230,144,52,0.3)" }}
      className="flex gap-6 items-start bg-white rounded-lg p-6 shadow-md cursor-pointer"
    >
      <div>{card.icon}</div>
      <div>
        <h3 className="text-2xl font-bold text-[#E69034] mb-2">{card.title}</h3>
        <p className="text-gray-700 leading-relaxed">{card.description}</p>
      </div>
    </motion.div>
  );
};

export default AboutCards;
