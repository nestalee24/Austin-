import React, { useState, useEffect, useRef } from 'react';

export const HomePage = () => {
  const [currentSection, setCurrentSection] = useState(0);
  const [showContent, setShowContent] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const sections = [
    {
      id: 'home',
      title: 'DESIGN MATTERS',
      subtitle: 'NAIROBI DESIGN STUDIO',
      description: 'Neo Design Studio is an award winning architectural and interior design studio.',
      image: 'https://images.unsplash.com/photo-1717685320782-abf7108f1bef',
      type: 'home'
    },
    {
      id: 'architectural',
      title: 'Architectural Design',
      image: 'https://images.unsplash.com/photo-1664129316044-1d66fcfb9680',
      type: 'service'
    },
    {
      id: 'interior',
      title: 'Interior Design',
      image: 'https://images.unsplash.com/photo-1717685320782-abf7108f1bef',
      type: 'service'
    },
    {
      id: 'commercial',
      title: 'Commercial Buildings',
      image: 'https://images.unsplash.com/photo-1594498367979-f5073e000c47',
      type: 'service'
    },
    {
      id: 'institutional',
      title: 'Institutional Design',
      image: 'https://images.unsplash.com/photo-1615052772250-2a5ed442761c',
      type: 'service'
    },
    {
      id: 'visualization',
      title: '3D Visualization',
      image: 'https://images.unsplash.com/photo-1621744965770-ad507bed097c',
      type: 'service'
    },
    {
      id: 'about',
      title: 'About Neo Design Studio',
      image: 'https://images.unsplash.com/photo-1648370337968-050f7b293b8e',
      type: 'info'
    },
    {
      id: 'contact',
      title: 'Contact',
      image: 'https://images.pexels.com/photos/6786903/pexels-photo-6786903.jpeg',
      type: 'info'
    }
  ];

  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (showContent) {
        setScrollY(window.scrollY);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showContent]);

  // Touch/Swipe handlers
  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].screenX;
    handleSwipe();
  };

  const handleSwipe = () => {
    const swipeThreshold = 50;
    const swipeLength = touchEndX.current - touchStartX.current;
    
    if (Math.abs(swipeLength) > swipeThreshold) {
      if (swipeLength > 0 && currentSection > 0) {
        // Swipe right - go to previous section
        navigateToSection(currentSection - 1);
      } else if (swipeLength < 0 && currentSection < sections.length - 1) {
        // Swipe left - go to next section
        navigateToSection(currentSection + 1);
      }
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft' && currentSection > 0) {
        navigateToSection(currentSection - 1);
      } else if (e.key === 'ArrowRight' && currentSection < sections.length - 1) {
        navigateToSection(currentSection + 1);
      } else if (e.key === 'Escape') {
        setShowContent(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSection, sections.length]);

  const navigateToSection = (index) => {
    setCurrentSection(index);
    setShowContent(false);
    setScrollY(0);
    window.scrollTo(0, 0);
  };

  const toggleContent = () => {
    setShowContent(!showContent);
    if (!showContent) {
      setScrollY(0);
      window.scrollTo(0, 0);
    }
  };

  const currentSectionData = sections[currentSection];

  return (
    <div 
      className="min-h-screen relative overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Preload background images */}
      {sections.map((section, index) => (
        <div
          key={section.id}
          className="preload-bg"
          style={{ backgroundImage: `url('${section.image}')` }}
        />
      ))}

      {/* Full-screen parallax background */}
      <div 
        className="parallax-bg"
        style={{
          backgroundImage: `url('${currentSectionData.image}')`,
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 p-6">
        <div className="flex justify-between items-center">
          <div className="text-white cursor-pointer" onClick={() => navigateToSection(0)}>
            <span className="text-2xl font-bold tracking-wider elegant-title">NEO</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      {!showContent && (
        <div className="parallax-content">
          <div className="text-center text-white max-w-4xl mx-auto px-6">
            <div className="animate-fade-up">
              {currentSectionData.type === 'home' ? (
                <>
                  <p className="small-caps text-shadow opacity-80 mb-4 stagger-1">
                    {currentSectionData.subtitle}
                  </p>
                  <h1 className="elegant-title text-5xl md:text-7xl lg:text-8xl mb-6 text-shadow stagger-2">
                    {currentSectionData.title}
                  </h1>
                  <p className="body-text text-xl md:text-2xl opacity-90 text-shadow stagger-3">
                    {currentSectionData.description}
                  </p>
                </>
              ) : (
                <>
                  <h1 className="elegant-title text-4xl md:text-6xl lg:text-7xl mb-8 text-shadow">
                    {currentSectionData.title}
                  </h1>
                  {currentSectionData.type === 'service' && (
                    <button
                      onClick={toggleContent}
                      className="elegant-button learn-more-btn group"
                    >
                      <span className="btn-text flex items-center space-x-3">
                        <span>LEARN MORE</span>
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </button>
                  )}
                  {currentSectionData.type === 'info' && (
                    <button
                      onClick={toggleContent}
                      className="elegant-button learn-more-btn group"
                    >
                      <span className="btn-text flex items-center space-x-3">
                        <span>VIEW DETAILS</span>
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Navigation Arrows */}
      {currentSection > 0 && (
        <button
          onClick={() => navigateToSection(currentSection - 1)}
          className="nav-arrow left"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {currentSection < sections.length - 1 && (
        <button
          onClick={() => navigateToSection(currentSection + 1)}
          className="nav-arrow right"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}

      {/* Progress Indicator */}
      <div className="progress-indicator">
        {sections.map((_, index) => (
          <button
            key={index}
            onClick={() => navigateToSection(index)}
            className={`progress-dot ${index === currentSection ? 'active' : ''}`}
          />
        ))}
      </div>

      {/* Swipe Instructions */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40 text-center">
        <p className="text-white text-sm opacity-70 small-caps">
          Swipe or use arrow keys to navigate
        </p>
      </div>

      {/* Content Overlay */}
      {showContent && (
        <div className={`content-overlay ${showContent ? 'entered' : 'entering'}`}>
          <button
            onClick={toggleContent}
            className="fixed top-6 right-6 text-white hover:opacity-70 transition-opacity z-50"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="scroll-content">
            {currentSectionData.id === 'architectural' && <ArchitecturalContent />}
            {currentSectionData.id === 'interior' && <InteriorContent />}
            {currentSectionData.id === 'commercial' && <CommercialContent />}
            {currentSectionData.id === 'institutional' && <InstitutionalContent />}
            {currentSectionData.id === 'visualization' && <VisualizationContent />}
            {currentSectionData.id === 'about' && <AboutContent />}
            {currentSectionData.id === 'contact' && <ContactContent />}
          </div>
        </div>
      )}
    </div>
  );
};

// Content Components
const ArchitecturalContent = () => (
  <div className="text-white space-y-12 animate-fade-up">
    <div className="text-center mb-16">
      <h2 className="elegant-title text-5xl md:text-6xl mb-8">Architectural Design</h2>
      <p className="text-2xl md:text-3xl font-light opacity-90 italic body-text max-w-4xl mx-auto">
        "The most important material with which we design, is light."
      </p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-6xl mx-auto">
      <div className="space-y-6">
        <h3 className="elegant-title text-3xl mb-6">Residential</h3>
        <p className="body-text text-lg opacity-80 leading-relaxed">
          Contemporary housing developments that combine modern design principles with local Kenyan architectural traditions. 
          We create homes that respond to climate, culture, and the unique lifestyle of our clients.
        </p>
        <p className="body-text text-lg opacity-80 leading-relaxed">
          Our residential projects prioritize natural light, cross-ventilation, and sustainable materials. 
          Each design reflects the aspirations of our clients while respecting the local environment.
        </p>
      </div>
      
      <div className="space-y-6">
        <h3 className="elegant-title text-3xl mb-6">Commercial</h3>
        <p className="body-text text-lg opacity-80 leading-relaxed">
          Office buildings and commercial complexes designed for Kenya's growing business sector. 
          Our designs prioritize functionality, sustainability, and the well-being of occupants.
        </p>
        <p className="body-text text-lg opacity-80 leading-relaxed">
          We create spaces that inspire productivity and collaboration, incorporating flexible layouts 
          that can adapt to changing business needs and technological advances.
        </p>
      </div>
    </div>

    <div className="mt-16 pt-12 border-t border-white border-opacity-20 max-w-4xl mx-auto">
      <p className="body-text text-xl opacity-70 text-center leading-relaxed">
        From initial concept through construction documentation, we provide comprehensive architectural services 
        that bring your vision to life while respecting budget and timeline constraints.
      </p>
    </div>
  </div>
);

const InteriorContent = () => (
  <div className="text-white space-y-12 animate-fade-up">
    <div className="text-center mb-16">
      <h2 className="elegant-title text-5xl md:text-6xl mb-8">Interior Design</h2>
      <p className="text-2xl md:text-3xl font-light opacity-90 italic body-text max-w-4xl mx-auto">
        "We aspire to create an interior experience that is both memorable, and timeless."
      </p>
    </div>
    
    <div className="space-y-16 max-w-4xl mx-auto">
      <div className="space-y-6">
        <h3 className="elegant-title text-3xl mb-6">Residential Interiors</h3>
        <p className="body-text text-lg opacity-80 leading-relaxed">
          Creating beautiful and functional interior spaces that reflect your personal style and enhance daily living. 
          We work with local artisans and materials to create unique, culturally relevant interiors.
        </p>
        <p className="body-text text-lg opacity-80 leading-relaxed">
          Our approach focuses on understanding how you live, ensuring every design decision supports your lifestyle 
          while creating spaces that inspire and comfort.
        </p>
      </div>
      
      <div className="space-y-6">
        <h3 className="elegant-title text-3xl mb-6">Commercial Interiors</h3>
        <p className="body-text text-lg opacity-80 leading-relaxed">
          Workplace design that promotes productivity, creativity, and employee well-being. 
          From corporate offices to hospitality spaces, we create environments that support your business goals.
        </p>
      </div>

      <div className="space-y-6">
        <h3 className="elegant-title text-3xl mb-6">Our Design Philosophy</h3>
        <p className="body-text text-lg opacity-80 leading-relaxed">
          Every interior design project begins with understanding how you live or work. We believe that great design 
          should enhance human experience, creating spaces that are not only visually stunning but also highly 
          functional and emotionally resonant.
        </p>
      </div>
    </div>
  </div>
);

const CommercialContent = () => (
  <div className="text-white space-y-12 animate-fade-up">
    <div className="text-center mb-16">
      <h2 className="elegant-title text-5xl md:text-6xl mb-8">Commercial Buildings</h2>
      <p className="text-2xl md:text-3xl font-light opacity-90 italic body-text max-w-4xl mx-auto">
        "Design is about a way of living, be it at home, in the workplace, relaxing, or entertaining."
      </p>
    </div>
    
    <div className="space-y-16 max-w-4xl mx-auto">
      <div className="space-y-6">
        <h3 className="elegant-title text-3xl mb-6">Office Buildings & Parks</h3>
        <p className="body-text text-lg opacity-80 leading-relaxed">
          Modern office complexes designed for efficiency and employee satisfaction. Our designs incorporate natural light, 
          sustainable systems, and flexible spaces that can adapt to changing business needs.
        </p>
      </div>
      
      <div className="space-y-6">
        <h3 className="elegant-title text-3xl mb-6">Commercial Complexes</h3>
        <p className="body-text text-lg opacity-80 leading-relaxed">
          Mixed-use developments and shopping centers that serve as community hubs. We design spaces that encourage 
          social interaction and economic activity while respecting the local context.
        </p>
      </div>

      <div className="space-y-6">
        <h3 className="elegant-title text-3xl mb-6">Retail & Hospitality</h3>
        <p className="body-text text-lg opacity-80 leading-relaxed">
          Creating memorable customer experiences through thoughtful design. From boutique hotels to retail spaces, 
          we design environments that reflect brand identity and enhance user experience.
        </p>
      </div>
    </div>
  </div>
);

const InstitutionalContent = () => (
  <div className="text-white space-y-12 animate-fade-up">
    <div className="text-center mb-16">
      <h2 className="elegant-title text-5xl md:text-6xl mb-8">Institutional Design</h2>
      <p className="text-2xl md:text-3xl font-light opacity-90 italic body-text max-w-4xl mx-auto">
        "Architecture that serves the community and enhances the public realm."
      </p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-6xl mx-auto">
      <div className="space-y-6">
        <h3 className="elegant-title text-3xl mb-6">Educational Facilities</h3>
        <p className="body-text text-lg opacity-80 leading-relaxed">
          Schools and universities designed to inspire learning and collaboration. We create flexible, technology-integrated 
          spaces that support modern educational methodologies.
        </p>
      </div>
      
      <div className="space-y-6">
        <h3 className="elegant-title text-3xl mb-6">Healthcare Architecture</h3>
        <p className="body-text text-lg opacity-80 leading-relaxed">
          Hospitals and clinics that prioritize patient well-being and operational efficiency. Our designs incorporate 
          healing environments that support both patients and healthcare professionals.
        </p>
      </div>
    </div>

    <div className="mt-16 space-y-6 max-w-4xl mx-auto">
      <h3 className="elegant-title text-3xl mb-6">Community Projects</h3>
      <p className="body-text text-lg opacity-80 leading-relaxed">
        Public buildings and community centers that serve as gathering places and civic landmarks. We design with 
        accessibility, sustainability, and community input at the forefront of our process.
      </p>
    </div>
  </div>
);

const VisualizationContent = () => (
  <div className="text-white space-y-12 animate-fade-up">
    <div className="text-center mb-16">
      <h2 className="elegant-title text-5xl md:text-6xl mb-8">3D Visualization</h2>
      <p className="text-2xl md:text-3xl font-light opacity-90 italic body-text max-w-4xl mx-auto">
        "Immersing clients into a virtual world of their projects."
      </p>
    </div>
    
    <div className="space-y-16 max-w-4xl mx-auto">
      <div className="space-y-6">
        <h3 className="elegant-title text-3xl mb-6">3D Renders</h3>
        <p className="body-text text-lg opacity-80 leading-relaxed">
          High quality still images that bring your architectural vision to life. Our photorealistic renders help clients 
          visualize spaces before construction begins, enabling informed decision-making throughout the design process.
        </p>
      </div>
      
      <div className="space-y-6">
        <h3 className="elegant-title text-3xl mb-6">HD Animations</h3>
        <p className="body-text text-lg opacity-80 leading-relaxed">
          Dynamic walkthroughs and flyovers that showcase your project from every angle. These animations are powerful 
          tools for presentations, marketing, and stakeholder engagement.
        </p>
      </div>

      <div className="space-y-6">
        <h3 className="elegant-title text-3xl mb-6">Virtual Reality Experiences</h3>
        <p className="body-text text-lg opacity-80 leading-relaxed">
          Immersive VR experiences that allow clients to "walk through" their future spaces. This cutting-edge technology 
          provides an unprecedented level of spatial understanding and design validation.
        </p>
      </div>

      <div className="mt-16 pt-12 border-t border-white border-opacity-20">
        <p className="body-text text-xl opacity-70 text-center leading-relaxed">
          Our visualization services support every phase of the design process, from early concept development 
          through marketing and construction administration.
        </p>
      </div>
    </div>
  </div>
);

const AboutContent = () => (
  <div className="text-white space-y-12 animate-fade-up">
    <div className="text-center mb-16">
      <h2 className="elegant-title text-5xl md:text-6xl mb-8">About Neo Design Studio</h2>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-6xl mx-auto">
      <div className="space-y-8">
        <p className="body-text text-lg opacity-80 leading-relaxed">
          Neo Design studio was started by a creative team in 2010 to provide quality yet affordable built environment. 
          Our expertise spans across residential housing, office blocks and office parks, institutional design, 
          hotel and hospitality, commercial complexes, malls and general community projects.
        </p>
        
        <p className="body-text text-lg opacity-80 leading-relaxed">
          We are also experts in visualisation for projects to immerse clients into a virtual world of their projects. 
          This is in the form of high quality still images (3D renders) and HD animations.
        </p>
      </div>
      
      <div className="space-y-8">
        <div>
          <h3 className="elegant-title text-3xl mb-6">Our Mission</h3>
          <p className="body-text text-lg opacity-80 leading-relaxed">
            To create architectural solutions that are not only aesthetically pleasing but also environmentally responsible, 
            culturally relevant, and economically viable for our clients and communities.
          </p>
        </div>
        
        <div>
          <h3 className="elegant-title text-3xl mb-6">Our Values</h3>
          <ul className="body-text text-lg opacity-80 space-y-3">
            <li>• Sustainable design practices</li>
            <li>• Cultural sensitivity and local context</li>
            <li>• Collaborative design process</li>
            <li>• Innovation and creativity</li>
            <li>• Quality and attention to detail</li>
          </ul>
        </div>
      </div>
    </div>

    <div className="mt-16 pt-12 border-t border-white border-opacity-20 max-w-4xl mx-auto">
      <h3 className="elegant-title text-3xl mb-8 text-center">Director</h3>
      <div className="text-center space-y-4">
        <h4 className="elegant-title text-2xl">Austin Ayara Okonji</h4>
        <p className="small-caps opacity-70">Barch Hons (UON) MAAK(A)</p>
        <p className="body-text text-lg opacity-80 leading-relaxed max-w-3xl mx-auto">
          With over a decade of experience in architectural design and project management, Austin leads our team 
          with a vision for creating built environments that enhance the quality of life for all users.
        </p>
      </div>
    </div>
  </div>
);

const ContactContent = () => (
  <div className="text-white space-y-12 animate-fade-up">
    <div className="text-center mb-16">
      <h2 className="elegant-title text-5xl md:text-6xl mb-8">Contact</h2>
      <p className="text-xl md:text-2xl font-light opacity-90 body-text max-w-3xl mx-auto">
        Contact us and let us know about your project, or find out more about our award winning services.
      </p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-6xl mx-auto">
      <div className="space-y-12">
        <div className="space-y-6">
          <h3 className="elegant-title text-2xl mb-4">Location</h3>
          <div className="body-text text-lg opacity-80 space-y-2">
            <p>Hewachi Apartments-Riruta</p>
            <p>Naivasha Road</p>
            <p>P.O. BOX 00100-0727435667</p>
            <p>G.P.O Nairobi</p>
          </div>
        </div>
        
        <div className="space-y-6">
          <h3 className="elegant-title text-2xl mb-4">Phone</h3>
          <p className="body-text text-lg opacity-80">+254 727 435 667</p>
        </div>
        
        <div className="space-y-6">
          <h3 className="elegant-title text-2xl mb-4">Email</h3>
          <div className="body-text text-lg opacity-80 space-y-2">
            <p>austinayara@gmail.com</p>
            <p>neodesignstudioltd@gmail.com</p>
          </div>
        </div>
      </div>
      
      <div className="space-y-8">
        <h3 className="elegant-title text-2xl mb-8">Start Your Project</h3>
        <form className="space-y-6">
          <div>
            <input
              type="text"
              placeholder="Name"
              className="w-full bg-transparent border-b border-white border-opacity-30 pb-3 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-70 body-text text-lg"
            />
          </div>
          
          <div>
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-transparent border-b border-white border-opacity-30 pb-3 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-70 body-text text-lg"
            />
          </div>
          
          <div>
            <input
              type="tel"
              placeholder="Phone"
              className="w-full bg-transparent border-b border-white border-opacity-30 pb-3 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-70 body-text text-lg"
            />
          </div>
          
          <div>
            <textarea
              placeholder="Tell us about your project"
              rows={4}
              className="w-full bg-transparent border-b border-white border-opacity-30 pb-3 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-70 resize-none body-text text-lg"
            ></textarea>
          </div>
          
          <button
            type="submit"
            className="elegant-button mt-8"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  </div>
);