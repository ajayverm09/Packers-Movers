import React from "react";
import { MapPin, Mail, Phone } from "lucide-react";
import { FaFacebookF, FaGooglePlusG, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Footer = () => {
  return (
    <footer className="bg-white text-gray-800">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 py-12 px-6">
        
        {/* Logo + Text */}
        <motion.div
          className=""
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <div className="flex items-center mb-4">
            <span className="text-4xl font-bold text-orange-500">P</span>
            <span className="text-3xl font-bold text-blue-900">ACKY</span>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Aenean commodo ligula eget dolor. Donec quam felis ultricies nec.
          </p>
        </motion.div>

        {/* Contact Us */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h3 className="font-bold text-lg mb-4">Contact Us</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <MapPin className="text-orange-500 w-5 h-5" /> 
              23- Envato Street, UK
            </li>
            <li className="flex items-center gap-2">
              <Mail className="text-orange-500 w-5 h-5" /> 
              test@email.com
            </li>
            <li className="flex items-center gap-2">
              <Phone className="text-orange-500 w-5 h-5" /> 
              +(234) 567-8901
            </li>
          </ul>
        </motion.div>

        {/* Discover */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h3 className="font-bold text-lg mb-4">Discover</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-orange-500 transition">
                Terms & Conditions
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-500 transition">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-500 transition">
                Support
              </a>
            </li>
          </ul>
        </motion.div>

        {/* Latest News */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h3 className="font-bold text-lg mb-4">Latest News</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 cursor-pointer gap-2">
            {[
              { id: 2, src: "https://images.pexels.com/photos/7464720/pexels-photo-7464720.jpeg", alt: "news1" },
              { id: 4, src: "https://images.pexels.com/photos/7464732/pexels-photo-7464732.jpeg", alt: "news2" },
              { id: 6, src: "https://images.pexels.com/photos/7464430/pexels-photo-7464430.jpeg", alt: "news3" },
              { id: 8, src: "https://images.pexels.com/photos/7464480/pexels-photo-7464480.jpeg", alt: "news4" },
            ].map(({ id, src, alt }) => (
              <Link key={id} to={`/blogs/${id}`}>
                <motion.img
                  src={src}
                  alt={alt}
                  className="rounded-lg h-16 w-20 shadow-sm"
                  whileHover={{ scale: 1.1, boxShadow: "0 10px 20px rgba(230,144,52,0.5)" }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
              </Link>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-orange-500 text-white py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 gap-4">
          
          {/* Socials */}
          <div className="flex gap-4 text-lg">
            {[FaFacebookF, FaGooglePlusG, FaInstagram].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                className="bg-white text-orange-500 rounded-full p-2 transition transform shadow-md"
                whileHover={{
                  scale: 1.15,
                  backgroundColor: "#E69034",
                  color: "#fff",
                  y: -4,
                  boxShadow: "0 10px 20px rgba(230,144,52,0.6)",
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Icon />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-sm text-center md:text-right">
            © {new Date().getFullYear()} All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
