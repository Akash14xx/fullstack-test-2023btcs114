import React from "react";
import { motion } from "framer-motion";
import { FaStethoscope, FaHeartbeat, FaSyringe, FaPills } from "react-icons/fa";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const HeroSection = () => {
  return (
    <section className="bg-gray-50 min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 1 }}
          className="space-y-6 text-center md:text-left"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            <span className="text-indigo-600">OUR FOCUS</span>{" "}
            YOUR HEALTH
          </h1>
          <p className="text-gray-600 text-lg md:text-xl max-w-lg mx-auto md:mx-0">
            We are dedicated to delivering the best medical services for you
            and your family. Trusted by thousands of patients every day.
          </p>
          <button className="px-6 py-3 bg-indigo-600 text-white rounded-full shadow-md hover:bg-indigo-700 transition">
            Book Appointment
          </button>
        </motion.div>

        
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ delay: 0.3, duration: 1 }}
          className="relative flex flex-col items-center"
        >
          <div className="bg-white w-64 h-80 rounded-xl shadow-lg flex flex-wrap justify-center items-center gap-8 p-6">
            <FaStethoscope className="text-indigo-600 text-6xl" />
            <FaHeartbeat className="text-red-500 text-6xl" />
            <FaSyringe className="text-blue-500 text-6xl" />
            <FaPills className="text-green-500 text-6xl" />
          </div>

          
          <div className="absolute right-0 top-10 space-y-4">
            <div className="bg-white shadow-md rounded-lg px-6 py-4 text-center">
              <p className="text-2xl font-bold text-indigo-600">3K+</p>
              <p className="text-sm text-gray-500">Patients</p>
            </div>
            <div className="bg-white shadow-md rounded-lg px-6 py-4 text-center">
              <p className="text-2xl font-bold text-indigo-600">200+</p>
              <p className="text-sm text-gray-500">Doctors</p>
            </div>
            <div className="bg-white shadow-md rounded-lg px-6 py-4 text-center">
              <p className="text-2xl font-bold text-indigo-600">50+</p>
              <p className="text-sm text-gray-500">Awards</p>
            </div>
          </div>
        </motion.div>

        
      </div>
    </section>
  );
};

export default HeroSection;
