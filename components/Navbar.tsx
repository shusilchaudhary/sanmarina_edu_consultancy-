import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X, Phone } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#/' },
    { 
      name: 'Study Abroad', 
      href: '#/study-abroad',
      dropdown: [
        { name: 'Australia', href: '#/study-abroad/aus' },
        { name: 'UK', href: '#/study-abroad/uk' },
        { name: 'Canada', href: '#/study-abroad/can' },
        { name: 'USA', href: '#/study-abroad/usa' },
        { name: 'Europe', href: '#/study-abroad/eur' },
        { name: 'Japan', href: '#/study-abroad/jp' },
        { name: 'South Korea', href: '#/study-abroad/jp' }
      ]
    },
    { 
      name: 'Scholarships', 
      href: '#/scholarships',
      dropdown: [
        { name: 'Scholarship in Germany', href: '#/scholarships/germany' },
        { name: 'Scholarship in Austria', href: '#/scholarships/austria' },
        { name: 'Scholarship in Norway', href: '#/scholarships/norway' },
        { name: 'Scholarship in Slovakia', href: '#/scholarships/slovakia' },
        { name: 'Scholarship in Romania', href: '#/scholarships/romania' }
      ]
    },
    { 
      name: 'Services', 
      href: '#/services',
      dropdown: [
        { name: 'Online Meeting', href: '#/services/online-counselling' },
        { name: 'Admission Counselling', href: '#/services/admission' },
        { name: 'Student Visa Services', href: '#/services/visa' },
        { name: 'Personality Assessment', href: '#/services/personality-test' }
      ]
    },
    {
      name: 'Test Preparation',
      href: '#/test-prep',
      dropdown: [
        { name: 'IELTS Preparation', href: '#/services/test-prep/ielts' },
        { name: 'PTE Preparation', href: '#/services/test-prep/pte' },
        { name: 'TOEFL Preparation', href: '#/services/test-prep/toefl' },
        { name: 'OET Preparation', href: '#/services/test-prep/oet' },
        { name: 'GRE Preparation', href: '#/services/test-prep/gre' },
        { name: 'Japanese Language (JLPT)', href: '#/services/test-prep/japanese' }
      ]
    },
    { 
      name: 'Resources', 
      href: '#/blog',
      dropdown: [
        { name: 'Events', href: '#/events' },
        { name: 'Success Stories', href: '#/success-stories' },
        { name: 'Blog', href: '#/blog' }
      ]
    },
    { name: 'About Us', href: '#/about' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-md py-2' : 'bg-white py-3'
    }`}>
      <div className="relative z-50 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex-shrink-0">
          <a href="#/" className="block">
            <img 
              src="/san_marina_logo.png" 
              alt="San Marina Education Consultancy" 
              className="h-16 md:h-24 w-auto object-contain transition-all"
            />
          </a>
        </div>

        {/* Desktop Navigation - Flex Centered */}
        <div className="hidden xl:flex flex-1 items-center justify-center px-4">
          <div className="flex items-center space-x-2 2xl:space-x-6">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                <a 
                  href={item.href}
                  className="text-[#001F3F] font-bold font-['Nunito'] tracking-wide hover-underline-animation flex items-center gap-1 py-2 text-sm 2xl:text-[16px] whitespace-nowrap"
                >
                  {item.name}
                  {item.dropdown && <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />}
                </a>
                {item.dropdown && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-2xl rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border border-gray-100 py-2 translate-y-2 group-hover:translate-y-0 z-50">
                    {item.dropdown.map((subItem) => (
                      <a 
                        key={subItem.name}
                        href={subItem.href}
                        className="block px-6 py-3 text-sm font-['Nunito'] font-bold text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        {subItem.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4 flex-shrink-0">
          {/* Desktop CTA */}
          <a 
            href="#contact" 
            className="hidden xl:flex bg-[#0056b3] hover:bg-[#004494] text-white px-5 py-2.5 rounded-md font-bold text-sm transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 items-center gap-2 whitespace-nowrap"
          >
            <Phone size={16} />
            <span>Book a Free Consultation</span>
          </a>

          {/* Mobile CTA */}
           <a 
            href="#contact" 
            className="xl:hidden bg-[#0056b3] text-white px-4 py-2 rounded-md font-bold text-xs shadow-md"
          >
            Book a Free Consultation
          </a>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="xl:hidden text-[#001F3F] p-2"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-white z-40 transition-transform duration-300 xl:hidden pt-24 px-6 overflow-y-auto ${
        isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col space-y-6 pb-20">
          {navItems.map((item) => (
            <div key={item.name} className="border-b border-gray-100 pb-4">
              <a 
                href={item.href}
                className="text-xl font-bold font-['Nunito'] text-[#001F3F] block mb-4"
                onClick={() => !item.dropdown && setIsMobileMenuOpen(false)}
              >
                {item.name}
              </a>
              {item.dropdown && (
                <div className="pl-4 space-y-3 border-l-2 border-blue-100 ml-1">
                  {item.dropdown.map((subItem) => (
                    <a 
                      key={subItem.name}
                      href={subItem.href}
                      className="block text-gray-600 font-['Nunito'] font-bold"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {subItem.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
