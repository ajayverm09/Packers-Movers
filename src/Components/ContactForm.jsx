import React, { useState } from "react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Add backend integration or email handling
    console.log("Form submitted:", formData);
    alert("Message sent!");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-4 sm:p-6 md:p-8 lg:p-12 w-full">
      <h2 className="text-2xl sm:text-3xl font-semibold text-[#273679] mb-6 sm:mb-8 text-center md:text-left">
        Get in Touch
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-4 sm:gap-6"
      >
        {/* Full Name */}
        <div className="flex flex-col">
          <label htmlFor="name" className="text-sm font-medium text-gray-700 mb-2">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="John Doe"
            value={formData.name}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-md px-4 py-3 sm:py-3 focus:outline-none focus:ring-2 focus:ring-[#e69034] transition text-base"
          />
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <label htmlFor="email" className="text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-md px-4 py-3 sm:py-3 focus:outline-none focus:ring-2 focus:ring-[#e69034] transition text-base"
          />
        </div>

        {/* Phone */}
        <div className="flex flex-col">
          <label htmlFor="phone" className="text-sm font-medium text-gray-700 mb-2">
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+1 234 567 890"
            value={formData.phone}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-md px-4 py-3 sm:py-3 focus:outline-none focus:ring-2 focus:ring-[#e69034] transition text-base"
          />
        </div>

        {/* Message */}
        <div className="flex flex-col">
          <label htmlFor="message" className="text-sm font-medium text-gray-700 mb-2">
            Message
          </label>
          <textarea
            id="message"
            rows="5"
            placeholder="Write your message here..."
            value={formData.message}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-md px-4 py-3 sm:py-3 focus:outline-none focus:ring-2 focus:ring-[#e69034] transition resize-none text-base"
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center md:justify-start mt-2">
          <button
            type="submit"
            className="w-full sm:w-auto bg-[#e69034] hover:bg-[#273679] hover:scale-105 active:scale-100 text-white font-semibold px-6 sm:px-8 py-3 rounded-md shadow-md transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#273679]/50"
          >
            Send Message
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;