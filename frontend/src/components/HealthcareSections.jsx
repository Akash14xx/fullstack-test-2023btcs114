import React from "react";
import { motion } from "framer-motion";
import { FaHeartbeat, FaUserMd, FaMicroscope, FaStethoscope } from "react-icons/fa";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const SectionWrapper = ({ children, delay = 0 }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={fadeInUp}
    transition={{ duration: 0.8, delay }}
  >
    {children}
  </motion.div>
);

const HealthcareSections = () => {
  return (
    <div className="bg-gray-50 text-gray-900">
      
      <section className="py-16 px-6 md:px-16">
        <SectionWrapper>
          <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-xl p-6 md:p-10 max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Find A Doctor</h2>
            <div className="flex flex-col md:flex-row items-center gap-4">
              <input
                type="text"
                placeholder="Search doctor by name"
                className="px-4 py-3 rounded-lg w-full text-gray-900"
              />
              <select className="px-4 py-3 rounded-lg text-gray-900 w-full md:w-1/4">
                <option>Speciality</option>
                <option>Cardiology</option>
                <option>Neurology</option>
              </select>
              <button className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-lg w-full md:w-auto">
                Search
              </button>
            </div>
          </div>
        </SectionWrapper>
      </section>

      
      <section className="py-16 px-6 md:px-16">
        <SectionWrapper>
          <div className="grid md:grid-cols-3 gap-6">
            {["General Checkup", "24/7 Support", "Surgery Services"].map((service, i) => (
              <motion.div
                key={service}
                className="bg-white shadow-md rounded-xl p-6"
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
              >
                <h3 className="text-xl font-semibold mb-2">{service}</h3>
                <p className="text-gray-600">High-quality {service.toLowerCase()} available for you.</p>
                <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                  Learn More
                </button>
              </motion.div>
            ))}
          </div>
        </SectionWrapper>
      </section>

      
      <section className="py-16 px-6 md:px-16">
        <SectionWrapper>
          <h2 className="text-3xl font-bold text-center mb-10">Get To Know Our Experts</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {["Dr. A Kumar", "Dr. B Sharma", "Dr. C Gupta"].map((doc, i) => (
              <motion.div
                key={doc}
                className="bg-white shadow-lg rounded-xl p-6 text-center"
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
              >
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-semibold">{doc}</h3>
                <p className="text-gray-500">Specialist</p>
              </motion.div>
            ))}
          </div>
        </SectionWrapper>
      </section>

      
      <section className="py-16 px-6 md:px-16 bg-white">
        <SectionWrapper>
          <h2 className="text-3xl font-bold text-center mb-12">What We Have</h2>
          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto text-center">
            {[
              { icon: <FaStethoscope />, title: "Emergency" },
              { icon: <FaUserMd />, title: "Dental Care" },
              { icon: <FaHeartbeat />, title: "Cardiology" },
              { icon: <FaMicroscope />, title: "Research" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="bg-gray-50 shadow-md rounded-xl p-6 flex flex-col items-center"
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
              >
                <div className="text-5xl text-indigo-600 mb-4">{item.icon}</div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
              </motion.div>
            ))}
          </div>
        </SectionWrapper>
      </section>

      
      <section className="py-16 px-6 md:px-16 bg-gradient-to-r from-blue-600 to-teal-600 text-white">
        <SectionWrapper>
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto text-center">
            {["Emergency Service", "24/7 Support", "Best Doctors", "Easy Appointments"].map(
              (point, i) => (
                <motion.div
                  key={point}
                  className="bg-indigo-800 p-6 rounded-xl shadow-lg"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.8 }}
                >
                  <h3 className="text-lg font-semibold mb-2">{point}</h3>
                  <p className="text-gray-300 text-sm">We provide {point.toLowerCase()} for our patients.</p>
                </motion.div>
              )
            )}
          </div>
        </SectionWrapper>
      </section>
    </div>
  );
};

export default HealthcareSections;
