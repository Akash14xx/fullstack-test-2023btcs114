import React, { useEffect, useRef, useState } from 'react';

const HealthcareServices = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      id: 1,
      title: 'Primary Care',
      description: 'Comprehensive healthcare services including preventive care, chronic disease management, and treatment of acute illnesses.',
      icon: '🩺',
      features: ['Annual Check-ups', 'Preventive Care', 'Chronic Disease Management']
    },
    {
      id: 2,
      title: 'Specialist Consultations',
      description: 'Access to top specialists in various fields including cardiology, dermatology, endocrinology, and more.',
      icon: '👨‍⚕️',
      features: ['Cardiology', 'Dermatology', 'Endocrinology', 'Neurology']
    },
    {
      id: 3,
      title: 'Emergency Care',
      description: '24/7 emergency services with state-of-the-art facilities and experienced emergency medicine physicians.',
      icon: '🚑',
      features: ['24/7 Availability', 'Trauma Care', 'Emergency Surgery']
    },
    {
      id: 4,
      title: 'Diagnostic Imaging',
      description: 'Advanced imaging services including MRI, CT scans, X-rays, and ultrasound for accurate diagnosis.',
      icon: '📷',
      features: ['MRI & CT Scans', 'X-Ray Services', 'Ultrasound']
    },
    {
      id: 5,
      title: 'Mental Health',
      description: 'Comprehensive mental health services including counseling, therapy, and psychiatric care.',
      icon: '🧠',
      features: ['Counseling', 'Therapy Sessions', 'Psychiatric Care']
    },
    {
      id: 6,
      title: 'Surgical Services',
      description: 'Advanced surgical procedures performed by experienced surgeons using the latest technology.',
      icon: '🔪',
      features: ['Minimally Invasive', 'Outpatient Surgery', 'Robotic Assistance']
    }
  ];

  return (
    <section 
      ref={sectionRef} 
      className="py-16 px-4 md:px-8 bg-gradient-to-b from-white to-blue-50"
      id="services"
    >
      <div className="max-w-6xl mx-auto">
       
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-light text-gray-800 mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Our Healthcare Services
          </h2>
          <div className={`w-20 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto rounded-full transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}></div>
          <p className={`text-lg text-gray-600 mt-6 max-w-3xl mx-auto transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            We offer comprehensive healthcare services to meet all your medical needs. Our team of experienced professionals is dedicated to providing the highest quality care.
          </p>
        </div>

       
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={service.id}
              className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-blue-50 group delay-${index * 100} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <div className="flex items-start mb-4">
                <div className="text-4xl mr-4 text-blue-500 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                  {service.title}
                </h3>
              </div>
              <p className="text-gray-600 mb-4">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-6 text-blue-600 font-medium hover:text-blue-800 transition-colors duration-300 flex items-center">
                Learn more
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        
        <div className={`mt-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-8 md:p-12 text-white text-center transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h3 className="text-2xl md:text-3xl font-semibold mb-4">Need Help Choosing a Service?</h3>
          <p className="text-blue-100 mb-6 max-w-3xl mx-auto">
            Our patient coordinators are here to help you find the right care for your needs. Schedule a free consultation today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-blue-50 transition-colors duration-300">
              Call Now: (555) 123-HELP
            </button>
            <button className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-blue-600 transition-colors duration-300">
              Schedule Online
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthcareServices;