import React, { useState, useEffect, useRef } from 'react';

export const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const [currentSection, setCurrentSection] = useState(null);
  const [showContent, setShowContent] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const sections = [
    'architectural',
    'interior', 
    'commercial',
    'institutional',
    'visualization',
    'about',
    'contact'
  ];

  useEffect(() => {
    // Show overlay text after page loads
    const timer = setTimeout(() => {
      setShowOverlay(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Touch/Swipe handlers
  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].screenX;
    handleSwipe();
  };

  const handleSwipe = () => {
    if (!currentSection) return;
    
    const swipeThreshold = 50;
    const swipeLength = touchEndX.current - touchStartX.current;
    
    if (Math.abs(swipeLength) > swipeThreshold) {
      const currentIndex = sections.indexOf(currentSection);
      
      if (swipeLength > 0 && currentIndex > 0) {
        // Swipe right - go to previous section
        setCurrentSection(sections[currentIndex - 1]);
        setShowContent(false);
      } else if (swipeLength < 0 && currentIndex < sections.length - 1) {
        // Swipe left - go to next section
        setCurrentSection(sections[currentIndex + 1]);
        setShowContent(false);
      }
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!currentSection) return;
      
      const currentIndex = sections.indexOf(currentSection);
      
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentSection(sections[currentIndex - 1]);
        setShowContent(false);
      } else if (e.key === 'ArrowRight' && currentIndex < sections.length - 1) {
        setCurrentSection(sections[currentIndex + 1]);
        setShowContent(false);
      } else if (e.key === 'Escape') {
        setCurrentSection(null);
        setShowContent(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSection, sections]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSectionClick = (section) => {
    setCurrentSection(section);
    setIsMenuOpen(false);
    setShowContent(false);
  };

  const closeSection = () => {
    setCurrentSection(null);
    setShowContent(false);
  };

  const toggleContent = () => {
    setShowContent(!showContent);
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
      <header className="fixed top-0 left-0 right-0 z-40 p-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="text-white cursor-pointer" onClick={closeSection}>
            <span className="text-2xl font-bold tracking-wider">NEO</span>
          </div>

          {/* Menu Toggle */}
          <button 
            onClick={toggleMenu}
            className="text-white z-50 relative"
          >
            {!isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Main Content Overlay */}
      {!currentSection && showOverlay && (
        <div className="fixed inset-0 z-10 pointer-events-none">
          <div className="absolute bottom-16 left-6 md:left-12 max-w-2xl">
            <div className="animate-fade-up">
              <p className="text-white text-xs md:text-sm tracking-widest uppercase mb-2 opacity-80">
                NAIROBI DESIGN STUDIO
              </p>
              <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-light tracking-wide leading-tight mb-4">
                DESIGN MATTERS
              </h1>
              <p className="text-white text-lg md:text-xl font-light opacity-90">
                Neo Design Studio is an award winning architectural and interior design studio.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-95">
          <div className="flex items-center justify-center h-full">
            <nav className="text-center">
              <ul className="space-y-6">
                <li>
                  <button
                    onClick={() => handleSectionClick('architectural')}
                    className="text-white text-3xl md:text-5xl font-light hover:opacity-70 transition-opacity tracking-wide"
                  >
                    Architectural Design
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleSectionClick('interior')}
                    className="text-white text-3xl md:text-5xl font-light hover:opacity-70 transition-opacity tracking-wide"
                  >
                    Interior Design
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleSectionClick('commercial')}
                    className="text-white text-3xl md:text-5xl font-light hover:opacity-70 transition-opacity tracking-wide"
                  >
                    Commercial Buildings
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleSectionClick('institutional')}
                    className="text-white text-3xl md:text-5xl font-light hover:opacity-70 transition-opacity tracking-wide"
                  >
                    Institutional Design
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleSectionClick('visualization')}
                    className="text-white text-3xl md:text-5xl font-light hover:opacity-70 transition-opacity tracking-wide"
                  >
                    3D Visualization
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleSectionClick('about')}
                    className="text-white text-3xl md:text-5xl font-light hover:opacity-70 transition-opacity tracking-wide"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleSectionClick('contact')}
                    className="text-white text-3xl md:text-5xl font-light hover:opacity-70 transition-opacity tracking-wide"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      )}

      {/* Section Content Overlays */}
      {currentSection && (
        <div 
          className="fixed inset-0 z-30 bg-black bg-opacity-90"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="h-full overflow-y-auto">
            <div className="min-h-full flex items-center justify-center p-6">
              <div className="max-w-6xl w-full">
                <button
                  onClick={closeSection}
                  className="fixed top-6 right-6 text-white hover:opacity-70 transition-opacity z-50"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {/* Navigation Arrows */}
                <div className="fixed top-1/2 left-6 transform -translate-y-1/2 z-40">
                  {sections.indexOf(currentSection) > 0 && (
                    <button
                      onClick={() => {
                        const currentIndex = sections.indexOf(currentSection);
                        setCurrentSection(sections[currentIndex - 1]);
                        setShowContent(false);
                      }}
                      className="text-white hover:opacity-70 transition-opacity"
                    >
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                  )}
                </div>

                <div className="fixed top-1/2 right-6 transform -translate-y-1/2 z-40">
                  {sections.indexOf(currentSection) < sections.length - 1 && (
                    <button
                      onClick={() => {
                        const currentIndex = sections.indexOf(currentSection);
                        setCurrentSection(sections[currentIndex + 1]);
                        setShowContent(false);
                      }}
                      className="text-white hover:opacity-70 transition-opacity"
                    >
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  )}
                </div>

                {currentSection === 'architectural' && <ArchitecturalSection showContent={showContent} toggleContent={toggleContent} />}
                {currentSection === 'interior' && <InteriorSection showContent={showContent} toggleContent={toggleContent} />}
                {currentSection === 'commercial' && <CommercialSection showContent={showContent} toggleContent={toggleContent} />}
                {currentSection === 'institutional' && <InstitutionalSection showContent={showContent} toggleContent={toggleContent} />}
                {currentSection === 'visualization' && <VisualizationSection showContent={showContent} toggleContent={toggleContent} />}
                {currentSection === 'about' && <AboutSection showContent={showContent} toggleContent={toggleContent} />}
                {currentSection === 'contact' && <ContactSection showContent={showContent} toggleContent={toggleContent} />}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Swipe Instructions */}
      {currentSection && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40">
          <p className="text-white text-sm opacity-70 text-center">
            Swipe or use arrow keys to navigate • ESC to close
          </p>
        </div>
      )}
    </div>
  );
};

// Base Section Component Template
const SectionTemplate = ({ title, image, children, showContent, toggleContent }) => (
  <div className="text-white animate-fade-up">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
      {/* Image Side */}
      <div className="relative">
        <img 
          src={image}
          alt={title}
          className="w-full h-96 lg:h-[500px] object-cover rounded-sm"
        />
        <div className="absolute inset-0 bg-black bg-opacity-20 rounded-sm"></div>
      </div>

      {/* Content Side */}
      <div className="space-y-8">
        <h2 className="text-4xl md:text-6xl font-light tracking-wide mb-8">{title}</h2>
        
        {!showContent ? (
          <button
            onClick={toggleContent}
            className="group flex items-center space-x-4 text-white border border-white border-opacity-30 px-8 py-4 hover:bg-white hover:text-black transition-all duration-300"
          >
            <span className="text-lg tracking-wide">LEARN MORE</span>
            <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        ) : (
          <div className="animate-fade-up space-y-6">
            {children}
            <button
              onClick={toggleContent}
              className="text-white text-sm opacity-70 hover:opacity-100 transition-opacity"
            >
              ← SHOW LESS
            </button>
          </div>
        )}
      </div>
    </div>
  </div>
);

// Section Components
const ArchitecturalSection = ({ showContent, toggleContent }) => (
  <SectionTemplate 
    title="Architectural Design" 
    image="https://images.unsplash.com/photo-1664129316044-1d66fcfb9680"
    showContent={showContent}
    toggleContent={toggleContent}
  >
    <p className="text-xl md:text-2xl font-light opacity-90 italic mb-8">
      "The most important material with which we design, is light."
    </p>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <h3 className="text-xl font-light mb-3 tracking-wide">Residential</h3>
        <p className="text-lg opacity-80 leading-relaxed">
          Contemporary housing developments that combine modern design principles with local Kenyan architectural traditions.
        </p>
      </div>
      
      <div>
        <h3 className="text-xl font-light mb-3 tracking-wide">Commercial</h3>
        <p className="text-lg opacity-80 leading-relaxed">
          Office buildings and commercial complexes designed for Kenya's growing business sector.
        </p>
      </div>
    </div>

    <div className="mt-8 pt-6 border-t border-white border-opacity-20">
      <p className="text-lg opacity-70">
        From initial concept through construction documentation, we provide comprehensive architectural services.
      </p>
    </div>
  </SectionTemplate>
);

const InteriorSection = ({ showContent, toggleContent }) => (
  <SectionTemplate 
    title="Interior Design" 
    image="https://images.unsplash.com/photo-1717685320782-abf7108f1bef"
    showContent={showContent}
    toggleContent={toggleContent}
  >
    <p className="text-xl md:text-2xl font-light opacity-90 italic mb-8">
      "We aspire to create an interior experience that is both memorable, and timeless."
    </p>
    
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-light mb-3 tracking-wide">Residential Interiors</h3>
        <p className="text-lg opacity-80 leading-relaxed">
          Creating beautiful and functional interior spaces that reflect your personal style and enhance daily living.
        </p>
      </div>
      
      <div>
        <h3 className="text-xl font-light mb-3 tracking-wide">Commercial Interiors</h3>
        <p className="text-lg opacity-80 leading-relaxed">
          Workplace design that promotes productivity, creativity, and employee well-being.
        </p>
      </div>
    </div>
  </SectionTemplate>
);

const CommercialSection = ({ showContent, toggleContent }) => (
  <SectionTemplate 
    title="Commercial Buildings" 
    image="https://images.unsplash.com/photo-1594498367979-f5073e000c47"
    showContent={showContent}
    toggleContent={toggleContent}
  >
    <p className="text-xl md:text-2xl font-light opacity-90 italic mb-8">
      "Design is about a way of living, be it at home, in the workplace, relaxing, or entertaining."
    </p>
    
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-light mb-3 tracking-wide">Office Buildings & Parks</h3>
        <p className="text-lg opacity-80 leading-relaxed">
          Modern office complexes designed for efficiency and employee satisfaction.
        </p>
      </div>
      
      <div>
        <h3 className="text-xl font-light mb-3 tracking-wide">Commercial Complexes</h3>
        <p className="text-lg opacity-80 leading-relaxed">
          Mixed-use developments that serve as community hubs and encourage social interaction.
        </p>
      </div>
    </div>
  </SectionTemplate>
);

const InstitutionalSection = ({ showContent, toggleContent }) => (
  <SectionTemplate 
    title="Institutional Design" 
    image="https://images.unsplash.com/photo-1615052772250-2a5ed442761c"
    showContent={showContent}
    toggleContent={toggleContent}
  >
    <p className="text-xl md:text-2xl font-light opacity-90 italic mb-8">
      "Architecture that serves the community and enhances the public realm."
    </p>
    
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-light mb-3 tracking-wide">Educational Facilities</h3>
        <p className="text-lg opacity-80 leading-relaxed">
          Schools and universities designed to inspire learning and collaboration.
        </p>
      </div>
      
      <div>
        <h3 className="text-xl font-light mb-3 tracking-wide">Healthcare Architecture</h3>
        <p className="text-lg opacity-80 leading-relaxed">
          Hospitals and clinics that prioritize patient well-being and operational efficiency.
        </p>
      </div>
    </div>
  </SectionTemplate>
);

const VisualizationSection = ({ showContent, toggleContent }) => (
  <SectionTemplate 
    title="3D Visualization" 
    image="https://images.unsplash.com/photo-1621744965770-ad507bed097c"
    showContent={showContent}
    toggleContent={toggleContent}
  >
    <p className="text-xl md:text-2xl font-light opacity-90 italic mb-8">
      "Immersing clients into a virtual world of their projects."
    </p>
    
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-light mb-3 tracking-wide">3D Renders</h3>
        <p className="text-lg opacity-80 leading-relaxed">
          High quality still images that bring your architectural vision to life.
        </p>
      </div>
      
      <div>
        <h3 className="text-xl font-light mb-3 tracking-wide">HD Animations</h3>
        <p className="text-lg opacity-80 leading-relaxed">
          Dynamic walkthroughs and flyovers that showcase your project from every angle.
        </p>
      </div>
    </div>
  </SectionTemplate>
);

const AboutSection = ({ showContent, toggleContent }) => (
  <SectionTemplate 
    title="About Neo Design Studio" 
    image="https://images.unsplash.com/photo-1648370337968-050f7b293b8e"
    showContent={showContent}
    toggleContent={toggleContent}
  >
    <div className="space-y-6">
      <p className="text-lg opacity-80 leading-relaxed">
        Neo Design studio was started by a creative team in 2010 to provide quality yet affordable built environment.
      </p>
      
      <div>
        <h3 className="text-xl font-light mb-3 tracking-wide">Director</h3>
        <p className="text-lg font-light">Austin Ayara Okonji</p>
        <p className="text-sm opacity-70">Barch Hons (UON) MAAK(A)</p>
      </div>
      
      <div>
        <h3 className="text-xl font-light mb-3 tracking-wide">Our Mission</h3>
        <p className="text-lg opacity-80 leading-relaxed">
          To create architectural solutions that are environmentally responsible, culturally relevant, and economically viable.
        </p>
      </div>
    </div>
  </SectionTemplate>
);

const ContactSection = ({ showContent, toggleContent }) => (
  <SectionTemplate 
    title="Contact" 
    image="https://images.pexels.com/photos/6786903/pexels-photo-6786903.jpeg"
    showContent={showContent}
    toggleContent={toggleContent}
  >
    <div className="space-y-8">
      <p className="text-xl font-light opacity-90 mb-8">
        Contact us and let us know about your project.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-light mb-2 tracking-wide">Location</h3>
            <p className="text-base opacity-80">Hewachi Apartments-Riruta, Naivasha Road, Nairobi</p>
          </div>
          
          <div>
            <h3 className="text-lg font-light mb-2 tracking-wide">Phone</h3>
            <p className="text-base opacity-80">+254 727 435 667</p>
          </div>
          
          <div>
            <h3 className="text-lg font-light mb-2 tracking-wide">Email</h3>
            <p className="text-base opacity-80">austinayara@gmail.com</p>
          </div>
        </div>
        
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full bg-transparent border-b border-white border-opacity-30 pb-2 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-70"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full bg-transparent border-b border-white border-opacity-30 pb-2 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-70"
          />
          <textarea
            placeholder="Tell us about your project"
            rows={3}
            className="w-full bg-transparent border-b border-white border-opacity-30 pb-2 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-70 resize-none"
          ></textarea>
          <button className="mt-4 px-6 py-2 border border-white border-opacity-70 text-white hover:bg-white hover:text-black transition-all duration-300 text-sm uppercase tracking-widest">
            Submit
          </button>
        </div>
      </div>
    </div>
  </SectionTemplate>
);