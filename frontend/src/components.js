import React, { useState, useEffect, useRef } from 'react';

// Navigation Component
export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className={`text-2xl font-bold tracking-tight ${
              scrolled ? 'text-black' : 'text-white'
            }`}>
              NEO DESIGN
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`font-medium transition-colors duration-200 hover:text-gray-600 ${
                  scrolled ? 'text-black' : 'text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${scrolled ? 'text-black' : 'text-white'}`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-sm rounded-lg mt-2 p-4">
            {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="block w-full text-left py-2 text-black hover:text-gray-600"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

// Hero Section Component
export const HeroSection = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1717685320782-abf7108f1bef')`
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-light tracking-wide mb-6 leading-tight">
          design matters
        </h1>
        <p className="text-xl md:text-2xl font-light mb-8 opacity-90">
          Creating quality yet affordable built environments since 2010
        </p>
        <div className="space-y-4">
          <p className="text-lg opacity-80">
            Architecture • Interior Design • Visualization • Planning
          </p>
        </div>
      </div>
    </section>
  );
};

// About Section Component  
export const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-light text-black mb-6">
                About Neo Design Studio
              </h2>
              <div className="w-16 h-0.5 bg-black mb-8"></div>
            </div>
            
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p className="text-lg">
                Neo Design studio was started by a creative team in 2010 to provide quality yet affordable built 
                environment. Our expertise spans across residential housing, office blocks and office parks, 
                institutional design, hotel and hospitality, commercial complexes, malls and general community projects.
              </p>
              
              <p className="text-lg">
                We are also experts in visualisation for projects to immerse clients into a virtual world of their 
                projects. This is in the form of high quality still images (3D renders) and HD animations.
              </p>
            </div>

            {/* Director Info */}
            <div className="border-l-4 border-gray-200 pl-6">
              <h3 className="text-xl font-semibold text-black mb-2">Director</h3>
              <p className="text-gray-700">Austin Ayara Okonji</p>
              <p className="text-sm text-gray-500">Barch Hons (UON) MAAK(A)</p>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/23496705/pexels-photo-23496705.jpeg"
              alt="Architectural team collaboration"
              className="w-full h-96 object-cover rounded-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

// Services Section Component
export const ServicesSection = () => {
  const services = [
    {
      title: "Architectural Design",
      description: "Comprehensive architectural solutions for residential and commercial projects",
      image: "https://images.unsplash.com/photo-1537151635-ec2498f8d719",
      category: "Design"
    },
    {
      title: "Interior Design", 
      description: "Creating beautiful and functional interior spaces that reflect your vision",
      image: "https://images.unsplash.com/photo-1591271003322-97ac0759907e",
      category: "Design"
    },
    {
      title: "Commercial Buildings",
      description: "Office blocks, office parks, and commercial complexes designed for efficiency",
      image: "https://images.unsplash.com/photo-1635214129246-bfca60cf0fc1",
      category: "Commercial"
    },
    {
      title: "Institutional Design",
      description: "Schools, hospitals, and public buildings that serve communities",
      image: "https://images.pexels.com/photos/1820362/pexels-photo-1820362.jpeg",
      category: "Institutional"
    },
    {
      title: "Hotel & Hospitality",
      description: "Creating memorable experiences through thoughtful hospitality design",
      image: "https://images.unsplash.com/photo-1707292993068-277b499f1f4f",
      category: "Hospitality"
    },
    {
      title: "3D Visualization",
      description: "High quality still images and HD animations to bring your projects to life",
      image: "https://images.unsplash.com/photo-1621744965770-ad507bed097c",
      category: "Visualization"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-black mb-6">Our Services</h2>
          <div className="w-16 h-0.5 bg-black mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From concept to completion, we provide comprehensive architectural and design services 
            tailored to your needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative overflow-hidden bg-white rounded-sm shadow-lg hover:shadow-xl transition-all duration-300">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all duration-300"></div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-white/90 text-black text-xs font-medium px-3 py-1 rounded-full">
                      {service.category}
                    </span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-black mb-3 group-hover:text-gray-700 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Portfolio Section Component
export const PortfolioSection = () => {
  const portfolioItems = [
    {
      title: "Modern Residential Complex",
      category: "Residential",
      image: "https://images.unsplash.com/photo-1603891345603-7163d3ee559e",
      description: "Contemporary housing development in Nairobi"
    },
    {
      title: "Corporate Office Tower",
      category: "Commercial", 
      image: "https://images.unsplash.com/photo-1561314597-f625dcd8305f",
      description: "Mixed-use commercial development"
    },
    {
      title: "Educational Institution",
      category: "Institutional",
      image: "https://images.unsplash.com/photo-1615052772250-2a5ed442761c",
      description: "Modern learning environment design"
    },
    {
      title: "Luxury Hotel Interior",
      category: "Hospitality",
      image: "https://images.pexels.com/photos/6603475/pexels-photo-6603475.jpeg",
      description: "Elegant hospitality interior design"
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-black mb-6">Our Work</h2>
          <div className="w-16 h-0.5 bg-black mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our diverse portfolio of architectural and design projects across Kenya.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioItems.map((item, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-sm">
                <img 
                  src={item.image}
                  alt={item.title}
                  className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="mb-2">
                    <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm opacity-90">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section Component
export const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-gray-900 text-white relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1568691056934-bf9701862242')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-4xl md:text-5xl font-light mb-6">Get In Touch</h2>
            <div className="w-16 h-0.5 bg-white mb-8"></div>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Contact us and let us know about your project, or find out more about our award winning services.
            </p>

            <div className="space-y-6">
              {/* Location */}
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 mt-1">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Location</h3>
                  <p className="text-gray-300">Hewachi Apartments-Riruta, Naivasha Road</p>
                  <p className="text-gray-300">P.O. BOX 00100-0727435667, G.P.O Nairobi</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 mt-1">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Phone</h3>
                  <p className="text-gray-300">+254 727 435 667</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 mt-1">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Email</h3>
                  <p className="text-gray-300">austinayara@gmail.com</p>
                  <p className="text-gray-300">neodesignstudioltd@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-black/30 backdrop-blur-sm p-8 rounded-sm">
            <h3 className="text-2xl font-semibold mb-6">Start Your Project</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <input 
                    type="text" 
                    placeholder="First Name"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-sm text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-colors"
                  />
                </div>
                <div>
                  <input 
                    type="text" 
                    placeholder="Last Name"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-sm text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-colors"
                  />
                </div>
              </div>
              
              <div>
                <input 
                  type="email" 
                  placeholder="Email Address"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-sm text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-colors"
                />
              </div>
              
              <div>
                <input 
                  type="tel" 
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-sm text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-colors"
                />
              </div>
              
              <div>
                <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-sm text-white focus:outline-none focus:border-white/40 transition-colors">
                  <option value="" className="text-black">Select Service</option>
                  <option value="architectural" className="text-black">Architectural Design</option>
                  <option value="interior" className="text-black">Interior Design</option>
                  <option value="commercial" className="text-black">Commercial Buildings</option>
                  <option value="institutional" className="text-black">Institutional Design</option>
                  <option value="hospitality" className="text-black">Hotel & Hospitality</option>
                  <option value="visualization" className="text-black">3D Visualization</option>
                </select>
              </div>
              
              <div>
                <textarea 
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-sm text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-colors resize-none"
                ></textarea>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-white text-black py-3 px-6 rounded-sm font-semibold hover:bg-gray-100 transition-colors duration-200"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer Component
export const Footer = () => {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">NEO DESIGN STUDIO</h3>
            <p className="text-gray-400 leading-relaxed mb-4">
              Creating quality yet affordable built environments since 2010. 
              From residential housing to commercial complexes, we bring your vision to life.
            </p>
            <p className="text-sm text-gray-500">
              Barch Hons (UON) MAAK(A)
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Architectural Design</li>
              <li>Interior Design</li>
              <li>Commercial Buildings</li>
              <li>Institutional Design</li>
              <li>Hotel & Hospitality</li>
              <li>3D Visualization</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-gray-400">
              <p>Hewachi Apartments-Riruta</p>
              <p>Naivasha Road, Nairobi</p>
              <p>+254 727 435 667</p>
              <p>austinayara@gmail.com</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Neo Design Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

// Main HomePage Component
export const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <ContactSection />
      <Footer />
    </div>
  );
};