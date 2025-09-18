import React, { useEffect, useRef, useState } from 'react';

const AboutUs = () => {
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

  const teamMembers = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      role: 'Chief Medical Officer',
      bio: 'Board-certified physician with 15+ years of experience in patient care and healthcare management.',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      role: 'Head of Research',
      bio: 'Leading researcher in medical innovation with numerous published papers in top medical journals.',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Patient Care Director',
      bio: 'Dedicated to ensuring exceptional patient experiences and quality care standards.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80'
    }
  ];

  const values = [
    {
      title: 'Compassion',
      description: 'Treating every patient with empathy and understanding',
      icon: '❤️'
    },
    {
      title: 'Innovation',
      description: 'Embracing cutting-edge medical technology and practices',
      icon: '⚡'
    },
    {
      title: 'Excellence',
      description: 'Maintaining the highest standards of medical care',
      icon: '✓'
    },
    {
      title: 'Community',
      description: 'Serving and supporting our local community',
      icon: '🤝'
    }
  ];

  return (
    <section 
      ref={sectionRef} 
      className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 py-16 px-4 md:px-8"
      id="about"
    >
      <div className="max-w-6xl mx-auto">
       
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-light text-gray-800 mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            About Our Healthcare Mission
          </h2>
          <div className={`w-20 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto rounded-full transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}></div>
        </div>

       
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
          <div className="lg:w-1/2 space-y-8">
            <div className={`transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h3 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">Compassionate Care, Advanced Medicine</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                For over two decades, we have been dedicated to providing exceptional 
                healthcare services to our community. Our state-of-the-art facilities 
                and compassionate medical professionals work together to deliver 
                personalized care that puts patients first.
              </p>
            </div>

            <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h3 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">Our Commitment</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe that everyone deserves access to quality healthcare. 
                Our team is committed to innovation, excellence, and making a 
                positive impact on the lives of our patients every day.
              </p>
            </div>

            <div className={`grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
                <h4 className="text-3xl font-bold text-blue-600 mb-2">20+</h4>
                <p className="text-gray-600">Years of Service</p>
              </div>
              <div className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
                <h4 className="text-3xl font-bold text-blue-600 mb-2">50k+</h4>
                <p className="text-gray-600">Patients Treated</p>
              </div>
              <div className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
                <h4 className="text-3xl font-bold text-blue-600 mb-2">100+</h4>
                <p className="text-gray-600">Medical Professionals</p>
              </div>
            </div>
          </div>

          <div className={`lg:w-1/2 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="rounded-2xl overflow-hidden shadow-2xl hover:shadow-2xl transition-shadow">
              <img 
                src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80" 
                alt="Healthcare team providing care" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mb-20">
          <h3 className={`text-3xl md:text-4xl font-light text-center text-gray-800 mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Our Core Values
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className={`bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 delay-${index * 100} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">{value.title}</h4>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        
        <div>
          <h3 className={`text-3xl md:text-4xl font-light text-center text-gray-800 mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Meet Our Leadership Team
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div 
                key={member.id}
                className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 delay-${index * 100} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <div className="h-64 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-semibold text-gray-800 mb-1">{member.name}</h4>
                  <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;