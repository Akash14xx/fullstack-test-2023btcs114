import React from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const Footer = () => {
  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      variants={fadeInUp}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="bg-gray-900 text-white py-12 px-6 md:px-16"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 text-center md:text-left">
        
        
        <div>
          <h2 className="text-2xl font-bold text-indigo-400 mb-4">HealthCare+</h2>
          <p className="text-gray-400 leading-relaxed">
            Your health is our priority. We provide world-class medical 
            services, modern facilities, and trusted healthcare 
            professionals dedicated to your well-being.
          </p>
        </div>

        
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#services" className="hover:text-indigo-400 transition">Our Services</a></li>
            <li><a href="#doctors" className="hover:text-indigo-400 transition">Find a Doctor</a></li>
            <li><a href="#about" className="hover:text-indigo-400 transition">About Us</a></li>
            <li><a href="#contact" className="hover:text-indigo-400 transition">Contact</a></li>
          </ul>
        </div>

        
        <div>
          <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
          <div className="flex justify-center md:justify-start space-x-6">
            <a href="https://facebook.com" target="_blank" rel="noreferrer"
              className="p-3 rounded-full bg-indigo-600 hover:bg-indigo-700 transition">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer"
              className="p-3 rounded-full bg-indigo-600 hover:bg-indigo-700 transition">
              <FaTwitter />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer"
              className="p-3 rounded-full bg-indigo-600 hover:bg-indigo-700 transition">
              <FaLinkedinIn />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer"
              className="p-3 rounded-full bg-indigo-600 hover:bg-indigo-700 transition">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} HealthCare+. All Rights Reserved.
      </div>
    </motion.footer>
  );
};

export default Footer;
