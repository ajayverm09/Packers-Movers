import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ContactModal from "./ContactModel"; // Adjust path if needed

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Handle scroll for background & shadow change
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mobile menu animation variants
  const menuVariants = {
    hidden: { opacity: 0, x: "100%" },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      x: "100%",
      transition: { duration: 0.3, ease: "easeIn" },
    },
  };

  return (
    <>
      <motion.nav
        initial={false}
        animate={scrolled ? "scrolled" : "top"}
        variants={{
          top: { backgroundColor: "rgba(255,255,255,0)", boxShadow: "none" },
          scrolled: {
            backgroundColor: "rgba(255,255,255,1)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            transition: { duration: 0.3 },
          },
        }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        <div
          className={`max-w-6xl mx-auto px-6 flex items-center justify-between h-24 rounded-bl-4xl ml-0 md:ml-64
            transition-all duration-300`}
        >
          {/* Logo */}
          <div className="flex items-center text-4xl md:text-5xl font-bold cursor-pointer select-none">
            <span className="text-orange-500">P</span>
            <span className="text-blue-900">ACKY</span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-10 text-xl md:text-2xl font-medium">
            {[
              { to: "/", label: "Home" },
              { to: "/about", label: "About" },
              { to: "/contact", label: "Contact" },
              { to: "/blogs", label: "Blogs" },
            ].map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  isActive
                    ? "text-orange-500 font-semibold"
                    : "text-gray-700 hover:text-orange-500 transition"
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* Get Quote Button (Desktop) */}
          <div className="hidden md:block">
            <button
              onClick={() => setShowModal(true)}
              className="bg-orange-500 rounded-bl-3xl hover:bg-blue-800 text-white px-6 py-2 transition duration-300"
            >
              Get a Quote
            </button>
          </div>

          {/* Hamburger Button (Mobile) */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              aria-expanded={isOpen}
              className="relative w-8 h-8 flex flex-col justify-between items-center group"
            >
              {/* Hamburger Lines */}
              <span
                className={`block h-1 w-full bg-gray-800 rounded-sm transform transition duration-300 ease-in-out
                origin-left
                ${isOpen ? "rotate-45 translate-y-3" : ""}`}
              />
              <span
                className={`block h-1 w-full bg-gray-800 rounded-sm transition duration-300 ease-in-out
                ${isOpen ? "opacity-0" : "opacity-100"}`}
              />
              <span
                className={`block h-1 w-full bg-gray-800 rounded-sm transform transition duration-300 ease-in-out
                origin-left
                ${isOpen ? "-rotate-45 -translate-y-3" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="mobile-menu"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={menuVariants}
              className="fixed top-24 right-0 w-64 h-screen bg-white shadow-lg rounded-bl-4xl px-8 py-10 flex flex-col"
            >
              <nav className="flex flex-col gap-6 text-2xl font-semibold text-gray-900">
                {[
                  { to: "/", label: "Home" },
                  { to: "/about", label: "About" },
                  { to: "/contact", label: "Contact" },
                  { to: "/blogs", label: "Blogs" },
                ].map(({ to, label }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === "/"}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      isActive
                        ? "text-orange-500"
                        : "hover:text-orange-500 transition"
                    }
                  >
                    {label}
                  </NavLink>
                ))}

                {/* Mobile Get Quote Button */}
                <button
                  onClick={() => {
                    setShowModal(true);
                    setIsOpen(false);
                  }}
                  className="bg-orange-500 cursor-pointer mt-auto text-white rounded-bl-3xl px-5 py-3 hover:bg-blue-800 transition duration-300"
                >
                  Get a Quote
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Contact Modal */}
      <ContactModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  );
};

export default Navbar;
