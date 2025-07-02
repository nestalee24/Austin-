import React, { useState, useEffect } from 'react';

export const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const [currentSection, setCurrentSection] = useState(null);

  useEffect(() => {
    // Show overlay text after page loads
    const timer = setTimeout(() => {
      setShowOverlay(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSectionClick = (section) => {
    setCurrentSection(section);
    setIsMenuOpen(false);
  };

  const closeSection = () => {
    setCurrentSection(null);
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
        <div className="fixed inset-0 z-30 bg-black bg-opacity-90">
          <div className="h-full overflow-y-auto">
            <div className="min-h-full flex items-center justify-center p-6">
              <div className="max-w-4xl w-full">
                <button
                  onClick={closeSection}
                  className="fixed top-6 right-6 text-white hover:opacity-70 transition-opacity z-50"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {currentSection === 'architectural' && <ArchitecturalSection />}
                {currentSection === 'interior' && <InteriorSection />}
                {currentSection === 'commercial' && <CommercialSection />}
                {currentSection === 'institutional' && <InstitutionalSection />}
                {currentSection === 'visualization' && <VisualizationSection />}
                {currentSection === 'about' && <AboutSection />}
                {currentSection === 'contact' && <ContactSection />}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Section Components
const ArchitecturalSection = () => (
  <div className="text-white animate-fade-up">
    <h2 className="text-4xl md:text-6xl font-light tracking-wide mb-8">Architectural Design</h2>
    <div className="space-y-8">
      <p className="text-xl md:text-2xl font-light opacity-90 italic mb-8">
        "The most important material with which we design, is light."
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-light mb-4 tracking-wide">Residential</h3>
          <p className="text-lg opacity-80 leading-relaxed">
            Contemporary housing developments that combine modern design principles with local Kenyan architectural traditions. 
            We create homes that respond to climate, culture, and the unique lifestyle of our clients.
          </p>
        </div>
        
        <div>
          <h3 className="text-2xl font-light mb-4 tracking-wide">Commercial</h3>
          <p className="text-lg opacity-80 leading-relaxed">
            Office buildings and commercial complexes designed for Kenya's growing business sector. 
            Our designs prioritize functionality, sustainability, and the well-being of occupants.
          </p>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-white border-opacity-20">
        <p className="text-lg opacity-70">
          From initial concept through construction documentation, we provide comprehensive architectural services 
          that bring your vision to life while respecting budget and timeline constraints.
        </p>
      </div>
    </div>
  </div>
);

const InteriorSection = () => (
  <div className="text-white animate-fade-up">
    <h2 className="text-4xl md:text-6xl font-light tracking-wide mb-8">Interior Design</h2>
    <div className="space-y-8">
      <p className="text-xl md:text-2xl font-light opacity-90 italic mb-8">
        "We aspire to create an interior experience that is both memorable, and timeless."
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-light mb-4 tracking-wide">Residential Interiors</h3>
          <p className="text-lg opacity-80 leading-relaxed">
            Creating beautiful and functional interior spaces that reflect your personal style and enhance daily living. 
            We work with local artisans and materials to create unique, culturally relevant interiors.
          </p>
        </div>
        
        <div>
          <h3 className="text-2xl font-light mb-4 tracking-wide">Commercial Interiors</h3>
          <p className="text-lg opacity-80 leading-relaxed">
            Workplace design that promotes productivity, creativity, and employee well-being. 
            From corporate offices to hospitality spaces, we create environments that support your business goals.
          </p>
        </div>
      </div>

      <div className="mt-12">
        <h3 className="text-2xl font-light mb-4 tracking-wide">Our Approach</h3>
        <p className="text-lg opacity-80 leading-relaxed">
          Every interior design project begins with understanding how you live or work. We create spaces that are not only 
          visually stunning but also highly functional and tailored to your specific needs and lifestyle.
        </p>
      </div>
    </div>
  </div>
);

const CommercialSection = () => (
  <div className="text-white animate-fade-up">
    <h2 className="text-4xl md:text-6xl font-light tracking-wide mb-8">Commercial Buildings</h2>
    <div className="space-y-8">
      <p className="text-xl md:text-2xl font-light opacity-90 italic mb-8">
        "Design is about a way of living, be it at home, in the workplace, relaxing, or entertaining."
      </p>
      
      <div className="space-y-8">
        <div>
          <h3 className="text-2xl font-light mb-4 tracking-wide">Office Buildings & Parks</h3>
          <p className="text-lg opacity-80 leading-relaxed">
            Modern office complexes designed for efficiency and employee satisfaction. Our designs incorporate natural light, 
            sustainable systems, and flexible spaces that can adapt to changing business needs.
          </p>
        </div>
        
        <div>
          <h3 className="text-2xl font-light mb-4 tracking-wide">Commercial Complexes</h3>
          <p className="text-lg opacity-80 leading-relaxed">
            Mixed-use developments and shopping centers that serve as community hubs. We design spaces that encourage 
            social interaction and economic activity while respecting the local context.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-light mb-4 tracking-wide">Retail & Hospitality</h3>
          <p className="text-lg opacity-80 leading-relaxed">
            Creating memorable customer experiences through thoughtful design. From boutique hotels to retail spaces, 
            we design environments that reflect brand identity and enhance user experience.
          </p>
        </div>
      </div>
    </div>
  </div>
);

const InstitutionalSection = () => (
  <div className="text-white animate-fade-up">
    <h2 className="text-4xl md:text-6xl font-light tracking-wide mb-8">Institutional Design</h2>
    <div className="space-y-8">
      <p className="text-xl md:text-2xl font-light opacity-90 italic mb-8">
        "Architecture that serves the community and enhances the public realm."
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-light mb-4 tracking-wide">Educational Facilities</h3>
          <p className="text-lg opacity-80 leading-relaxed">
            Schools and universities designed to inspire learning and collaboration. We create flexible, technology-integrated 
            spaces that support modern educational methodologies.
          </p>
        </div>
        
        <div>
          <h3 className="text-2xl font-light mb-4 tracking-wide">Healthcare Architecture</h3>
          <p className="text-lg opacity-80 leading-relaxed">
            Hospitals and clinics that prioritize patient well-being and operational efficiency. Our designs incorporate 
            healing environments that support both patients and healthcare professionals.
          </p>
        </div>
      </div>

      <div className="mt-12">
        <h3 className="text-2xl font-light mb-4 tracking-wide">Community Projects</h3>
        <p className="text-lg opacity-80 leading-relaxed">
          Public buildings and community centers that serve as gathering places and civic landmarks. We design with 
          accessibility, sustainability, and community input at the forefront of our process.
        </p>
      </div>
    </div>
  </div>
);

const VisualizationSection = () => (
  <div className="text-white animate-fade-up">
    <h2 className="text-4xl md:text-6xl font-light tracking-wide mb-8">3D Visualization</h2>
    <div className="space-y-8">
      <p className="text-xl md:text-2xl font-light opacity-90 italic mb-8">
        "Immersing clients into a virtual world of their projects."
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-light mb-4 tracking-wide">3D Renders</h3>
          <p className="text-lg opacity-80 leading-relaxed">
            High quality still images that bring your architectural vision to life. Our photorealistic renders help clients 
            visualize spaces before construction begins, enabling informed decision-making.
          </p>
        </div>
        
        <div>
          <h3 className="text-2xl font-light mb-4 tracking-wide">HD Animations</h3>
          <p className="text-lg opacity-80 leading-relaxed">
            Dynamic walkthroughs and flyovers that showcase your project from every angle. These animations are powerful 
            tools for presentations, marketing, and stakeholder engagement.
          </p>
        </div>
      </div>

      <div className="mt-12">
        <h3 className="text-2xl font-light mb-4 tracking-wide">Virtual Reality</h3>
        <p className="text-lg opacity-80 leading-relaxed">
          Immersive VR experiences that allow clients to "walk through" their future spaces. This cutting-edge technology 
          provides an unprecedented level of spatial understanding and design validation.
        </p>
      </div>

      <div className="mt-12 pt-8 border-t border-white border-opacity-20">
        <p className="text-lg opacity-70">
          Our visualization services support every phase of the design process, from early concept development 
          through marketing and construction administration.
        </p>
      </div>
    </div>
  </div>
);

const AboutSection = () => (
  <div className="text-white animate-fade-up">
    <h2 className="text-4xl md:text-6xl font-light tracking-wide mb-8">About Neo Design Studio</h2>
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <p className="text-lg opacity-80 leading-relaxed mb-6">
            Neo Design studio was started by a creative team in 2010 to provide quality yet affordable built environment. 
            Our expertise spans across residential housing, office blocks and office parks, institutional design, 
            hotel and hospitality, commercial complexes, malls and general community projects.
          </p>
          
          <p className="text-lg opacity-80 leading-relaxed">
            We are also experts in visualisation for projects to immerse clients into a virtual world of their projects. 
            This is in the form of high quality still images (3D renders) and HD animations.
          </p>
        </div>
        
        <div>
          <h3 className="text-2xl font-light mb-4 tracking-wide">Our Mission</h3>
          <p className="text-lg opacity-80 leading-relaxed mb-6">
            To create architectural solutions that are not only aesthetically pleasing but also environmentally responsible, 
            culturally relevant, and economically viable for our clients and communities.
          </p>
          
          <h3 className="text-2xl font-light mb-4 tracking-wide">Our Values</h3>
          <ul className="text-lg opacity-80 space-y-2">
            <li>• Sustainable design practices</li>
            <li>• Cultural sensitivity and local context</li>
            <li>• Collaborative design process</li>
            <li>• Innovation and creativity</li>
            <li>• Quality and attention to detail</li>
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-white border-opacity-20">
        <h3 className="text-2xl font-light mb-4 tracking-wide">Director</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-xl font-light mb-2">Austin Ayara Okonji</h4>
            <p className="text-sm opacity-70 mb-4">Barch Hons (UON) MAAK(A)</p>
            <p className="text-lg opacity-80 leading-relaxed">
              With over a decade of experience in architectural design and project management, Austin leads our team 
              with a vision for creating built environments that enhance the quality of life for all users.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const ContactSection = () => (
  <div className="text-white animate-fade-up">
    <h2 className="text-4xl md:text-6xl font-light tracking-wide mb-8">Contact</h2>
    <div className="space-y-8">
      <p className="text-xl md:text-2xl font-light opacity-90 mb-8">
        Contact us and let us know about your project, or find out more about our award winning services.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-light mb-3 tracking-wide">Location</h3>
            <p className="text-lg opacity-80">Hewachi Apartments-Riruta</p>
            <p className="text-lg opacity-80">Naivasha Road</p>
            <p className="text-lg opacity-80">P.O. BOX 00100-0727435667</p>
            <p className="text-lg opacity-80">G.P.O Nairobi</p>
          </div>
          
          <div>
            <h3 className="text-xl font-light mb-3 tracking-wide">Phone</h3>
            <p className="text-lg opacity-80">+254 727 435 667</p>
          </div>
          
          <div>
            <h3 className="text-xl font-light mb-3 tracking-wide">Email</h3>
            <p className="text-lg opacity-80">austinayara@gmail.com</p>
            <p className="text-lg opacity-80">neodesignstudioltd@gmail.com</p>
          </div>
        </div>
        
        <div>
          <form className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Name"
                className="w-full bg-transparent border-b border-white border-opacity-30 pb-2 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-70 text-lg"
              />
            </div>
            
            <div>
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-transparent border-b border-white border-opacity-30 pb-2 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-70 text-lg"
              />
            </div>
            
            <div>
              <input
                type="tel"
                placeholder="Phone"
                className="w-full bg-transparent border-b border-white border-opacity-30 pb-2 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-70 text-lg"
              />
            </div>
            
            <div>
              <textarea
                placeholder="Tell us about your project"
                rows={4}
                className="w-full bg-transparent border-b border-white border-opacity-30 pb-2 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-70 resize-none text-lg"
              ></textarea>
            </div>
            
            <button
              type="submit"
              className="mt-8 px-8 py-3 border border-white border-opacity-70 text-white hover:bg-white hover:text-black transition-all duration-300 text-sm uppercase tracking-widest"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
);