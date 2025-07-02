import React, { useState, useEffect } from 'react';

// Main HomePage Component - Exact Minale + Mann Clone
export const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [currentSection, setCurrentSection] = useState('home');

  useEffect(() => {
    // Show content after a brief delay to mimic the original
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSectionChange = (section) => {
    setCurrentSection(section);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Fixed Background Image */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1717685320782-abf7108f1bef')`
        }}
      />
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 p-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="text-white">
            <h1 className="text-3xl font-bold tracking-wider">NEO</h1>
          </div>

          {/* Menu Button */}
          <button 
            onClick={toggleMenu}
            className="text-white hover:text-gray-300 transition-colors"
          >
            <div className="flex flex-col space-y-1">
              <div className="w-6 h-0.5 bg-current"></div>
              <div className="w-6 h-0.5 bg-current"></div>
              <div className="w-6 h-0.5 bg-current"></div>
            </div>
          </button>
        </div>
      </header>

      {/* Overlay Content */}
      <div className="relative z-10 min-h-screen flex flex-col justify-center">
        {/* Main Content Area */}
        <div className="px-6 md:px-12 max-w-4xl">
          {showContent && (
            <div className="animate-fade-in">
              {currentSection === 'home' && <HomeContent />}
              {currentSection === 'about' && <AboutContent />}
              {currentSection === 'services' && <ServicesContent />}
              {currentSection === 'portfolio' && <PortfolioContent />}
              {currentSection === 'contact' && <ContactContent />}
            </div>
          )}
        </div>
      </div>

      {/* Navigation Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm">
          <div className="absolute top-6 right-6">
            <button 
              onClick={toggleMenu}
              className="text-white hover:text-gray-300 transition-colors"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="flex items-center justify-center min-h-screen">
            <nav className="text-center space-y-8">
              <button 
                onClick={() => handleSectionChange('home')}
                className="block text-4xl md:text-6xl font-light text-white hover:text-gray-300 transition-colors tracking-wide"
              >
                HOME
              </button>
              <button 
                onClick={() => handleSectionChange('about')}
                className="block text-4xl md:text-6xl font-light text-white hover:text-gray-300 transition-colors tracking-wide"
              >
                ABOUT
              </button>
              <button 
                onClick={() => handleSectionChange('services')}
                className="block text-4xl md:text-6xl font-light text-white hover:text-gray-300 transition-colors tracking-wide"
              >
                SERVICES
              </button>
              <button 
                onClick={() => handleSectionChange('portfolio')}
                className="block text-4xl md:text-6xl font-light text-white hover:text-gray-300 transition-colors tracking-wide"
              >
                PORTFOLIO
              </button>
              <button 
                onClick={() => handleSectionChange('contact')}
                className="block text-4xl md:text-6xl font-light text-white hover:text-gray-300 transition-colors tracking-wide"
              >
                CONTACT
              </button>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
};

// Home Content Component
const HomeContent = () => {
  return (
    <div className="text-white space-y-6">
      <div className="mb-8">
        <p className="text-sm md:text-base tracking-widest uppercase opacity-80 mb-4">
          NAIROBI DESIGN STUDIO
        </p>
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-wide leading-tight">
          DESIGN MATTERS
        </h2>
      </div>
      
      <div className="max-w-2xl">
        <p className="text-lg md:text-xl font-light opacity-90 leading-relaxed">
          Neo Design Studio is an award winning architectural and interior design studio.
        </p>
      </div>
    </div>
  );
};

// About Content Component
const AboutContent = () => {
  return (
    <div className="text-white space-y-8">
      <div className="mb-8">
        <p className="text-sm md:text-base tracking-widest uppercase opacity-80 mb-4">
          ABOUT NEO DESIGN STUDIO
        </p>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-wide leading-tight mb-8">
          CREATING QUALITY<br />
          BUILT ENVIRONMENTS
        </h2>
      </div>
      
      <div className="max-w-3xl space-y-6">
        <p className="text-lg md:text-xl font-light opacity-90 leading-relaxed">
          Neo Design studio was started by a creative team in 2010 to provide quality yet affordable built 
          environment. Our expertise spans across residential housing, office blocks and office parks, 
          institutional design, hotel and hospitality, commercial complexes, malls and general community projects.
        </p>
        
        <p className="text-lg md:text-xl font-light opacity-90 leading-relaxed">
          We are also experts in visualisation for projects to immerse clients into a virtual world of their 
          projects. This is in the form of high quality still images (3D renders) and HD animations.
        </p>

        <div className="mt-8 pt-8 border-t border-white/20">
          <p className="text-sm uppercase tracking-widest opacity-80 mb-2">DIRECTOR</p>
          <p className="text-xl font-light">Austin Ayara Okonji</p>
          <p className="text-sm opacity-70">Barch Hons (UON) MAAK(A)</p>
        </div>
      </div>
    </div>
  );
};

// Services Content Component
const ServicesContent = () => {
  return (
    <div className="text-white space-y-8">
      <div className="mb-8">
        <p className="text-sm md:text-base tracking-widest uppercase opacity-80 mb-4">
          OUR SERVICES
        </p>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-wide leading-tight mb-8">
          COMPREHENSIVE<br />
          DESIGN SOLUTIONS
        </h2>
      </div>
      
      <div className="max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-light tracking-wide">ARCHITECTURAL DESIGN</h3>
            <p className="text-lg opacity-90 leading-relaxed">
              Comprehensive architectural solutions for residential and commercial projects.
            </p>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-2xl font-light tracking-wide">INTERIOR DESIGN</h3>
            <p className="text-lg opacity-90 leading-relaxed">
              Creating beautiful and functional interior spaces that reflect your vision.
            </p>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-2xl font-light tracking-wide">COMMERCIAL BUILDINGS</h3>
            <p className="text-lg opacity-90 leading-relaxed">
              Office blocks, office parks, and commercial complexes designed for efficiency.
            </p>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-2xl font-light tracking-wide">INSTITUTIONAL DESIGN</h3>
            <p className="text-lg opacity-90 leading-relaxed">
              Schools, hospitals, and public buildings that serve communities.
            </p>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-2xl font-light tracking-wide">HOTEL & HOSPITALITY</h3>
            <p className="text-lg opacity-90 leading-relaxed">
              Creating memorable experiences through thoughtful hospitality design.
            </p>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-2xl font-light tracking-wide">3D VISUALIZATION</h3>
            <p className="text-lg opacity-90 leading-relaxed">
              High quality still images and HD animations to bring your projects to life.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Portfolio Content Component
const PortfolioContent = () => {
  return (
    <div className="text-white space-y-8">
      <div className="mb-8">
        <p className="text-sm md:text-base tracking-widest uppercase opacity-80 mb-4">
          OUR PORTFOLIO
        </p>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-wide leading-tight mb-8">
          EXCEPTIONAL<br />
          PROJECTS
        </h2>
      </div>
      
      <div className="max-w-4xl">
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-light tracking-wide">RESIDENTIAL PROJECTS</h3>
              <p className="text-lg opacity-90 leading-relaxed">
                Contemporary housing developments across Nairobi, combining modern design with local context.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-2xl font-light tracking-wide">COMMERCIAL DEVELOPMENTS</h3>
              <p className="text-lg opacity-90 leading-relaxed">
                Mixed-use commercial complexes and office buildings designed for Kenya's growing business sector.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-2xl font-light tracking-wide">INSTITUTIONAL BUILDINGS</h3>
              <p className="text-lg opacity-90 leading-relaxed">
                Educational and healthcare facilities that serve local communities with modern amenities.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-2xl font-light tracking-wide">HOSPITALITY DESIGN</h3>
              <p className="text-lg opacity-90 leading-relaxed">
                Hotel and restaurant interiors that showcase Kenyan culture with contemporary flair.
              </p>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/20">
            <p className="text-lg opacity-80 italic">
              "Each project is a unique response to site, program, and the aspirations of our clients."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Contact Content Component
const ContactContent = () => {
  return (
    <div className="text-white space-y-8">
      <div className="mb-8">
        <p className="text-sm md:text-base tracking-widest uppercase opacity-80 mb-4">
          GET IN TOUCH
        </p>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-wide leading-tight mb-8">
          START YOUR<br />
          PROJECT
        </h2>
      </div>
      
      <div className="max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <p className="text-lg md:text-xl font-light opacity-90 leading-relaxed">
              Contact us and let us know about your project, or find out more about our award winning services.
            </p>
            
            <div className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-widest opacity-80 mb-2">LOCATION</p>
                <p className="text-lg font-light">Hewachi Apartments-Riruta</p>
                <p className="text-lg font-light">Naivasha Road, Nairobi</p>
                <p className="text-lg font-light">P.O. BOX 00100-0727435667</p>
              </div>
              
              <div>
                <p className="text-sm uppercase tracking-widest opacity-80 mb-2">PHONE</p>
                <p className="text-lg font-light">+254 727 435 667</p>
              </div>
              
              <div>
                <p className="text-sm uppercase tracking-widest opacity-80 mb-2">EMAIL</p>
                <p className="text-lg font-light">austinayara@gmail.com</p>
                <p className="text-lg font-light">neodesignstudioltd@gmail.com</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="Your Name"
                className="w-full px-0 py-3 bg-transparent border-0 border-b border-white/30 text-white placeholder-white/70 focus:outline-none focus:border-white/70 text-lg font-light"
              />
              
              <input 
                type="email" 
                placeholder="Email Address"
                className="w-full px-0 py-3 bg-transparent border-0 border-b border-white/30 text-white placeholder-white/70 focus:outline-none focus:border-white/70 text-lg font-light"
              />
              
              <input 
                type="tel" 
                placeholder="Phone Number"
                className="w-full px-0 py-3 bg-transparent border-0 border-b border-white/30 text-white placeholder-white/70 focus:outline-none focus:border-white/70 text-lg font-light"
              />
              
              <textarea 
                rows={4}
                placeholder="Tell us about your project..."
                className="w-full px-0 py-3 bg-transparent border-0 border-b border-white/30 text-white placeholder-white/70 focus:outline-none focus:border-white/70 resize-none text-lg font-light"
              ></textarea>
            </div>
            
            <button 
              type="submit"
              className="mt-8 px-8 py-3 border border-white/70 text-white hover:bg-white hover:text-black transition-all duration-300 text-sm uppercase tracking-widest font-light"
            >
              Send Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};