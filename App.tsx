import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Scholarships from './pages/Scholarships';
import ScholarshipDetail from './pages/ScholarshipDetail';
import StudyAbroadDetail from './pages/StudyAbroadDetail';
import TestPrepDetail from './pages/TestPrepDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import Events from './pages/Events';
import SuccessStories from './pages/SuccessStories';
import ServiceDetail from './pages/ServiceDetail';
import { BookOpen, GraduationCap, Globe, Stethoscope, Calculator, Award } from 'lucide-react';

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash || '#/');
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Simple Router Implementation
  const renderPage = () => {
    // Priority matching for sub-pages
    if (currentPath.startsWith('#/scholarships/')) {
      const parts = currentPath.split('#/scholarships/');
      if (parts.length > 1 && parts[1]) {
        return <ScholarshipDetail countryId={parts[1]} />;
      }
    }

    if (currentPath.startsWith('#/study-abroad/')) {
      const parts = currentPath.split('#/study-abroad/');
      if (parts.length > 1 && parts[1]) {
        return <StudyAbroadDetail countryId={parts[1]} />;
      }
    }

    if (currentPath.startsWith('#/services/test-prep/')) {
      const parts = currentPath.split('#/services/test-prep/');
      if (parts.length > 1 && parts[1]) {
        return <TestPrepDetail programId={parts[1]} />;
      }
    }

    if (currentPath.startsWith('#/services/')) {
        const parts = currentPath.split('#/services/');
        if (parts.length > 1 && parts[1] && !parts[1].startsWith('test-prep')) {
            return <ServiceDetail serviceId={parts[1]} />;
        }
    }

    // Exact path matching
    switch (currentPath) {
      case '#/':
        return <Home />;
      case '#/scholarships':
        return <Scholarships />;
      case '#/about':
        return <About />;
      case '#/contact':
        return <Contact />;
      case '#/events':
        return <Events />;
      case '#/success-stories':
        return <SuccessStories />;
        
      case '#/study-abroad':
        return (
          <div className="pt-40 pb-20 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4">
              <h1 className="text-5xl font-bold text-[#001F3F] mb-4 text-center">Global Study Destinations</h1>
              <p className="text-gray-500 mb-12 text-center max-w-2xl mx-auto">Explore comprehensive guides for top-tier international education hubs.</p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {['aus', 'uk', 'usa', 'can', 'eur', 'jp'].map(id => (
                  <a key={id} href={`#/study-abroad/${id}`} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-all text-center group">
                     <h3 className="text-2xl font-bold text-[#001F3F] mb-2 uppercase">{id === 'aus' ? 'Australia' : id === 'jp' ? 'Japan & Korea' : id === 'eur' ? 'Europe' : id.toUpperCase()}</h3>
                     <span className="text-blue-600 font-bold group-hover:underline">View Destination Guide →</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        );
      case '#/test-prep':
        return (
          <div className="pt-40 pb-20 bg-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <BookOpen size={16} />
                <span>Language & Test Mastery</span>
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-[#001F3F] mb-6">Test Preparation Programs</h1>
              <p className="text-gray-500 mb-16 max-w-2xl mx-auto text-lg leading-relaxed">Master the requirements for your international journey with our world-class training programs led by certified experts.</p>
              
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { id: 'ielts', name: 'IELTS Prep', desc: 'Achieve Band 7.5+ with Nepal\'s top trainers.', icon: <GraduationCap /> },
                  { id: 'pte', name: 'PTE Academic', desc: 'Fast-track your success with computer-based training.', icon: <BookOpen /> },
                  { id: 'toefl', name: 'TOEFL iBT', desc: 'Accepted by 100% of UK, Australian, and NZ universities.', icon: <Globe /> },
                  { id: 'oet', name: 'OET Preparation', desc: 'The English test for healthcare professionals.', icon: <Stethoscope /> },
                  { id: 'gre', name: 'GRE Prep', desc: 'Get into top graduate schools worldwide.', icon: <Calculator /> },
                  { id: 'japanese', name: 'Japanese Language', desc: 'Learn from N1/N2 level certified instructors.', icon: <Award /> }
                ].map(prog => (
                  <a href={`#/services/test-prep/${prog.id}`} key={prog.id} className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 hover:border-blue-200 transition-all flex flex-col items-center group">
                    <div className="bg-white p-4 rounded-2xl shadow-sm mb-6 text-blue-600 group-hover:scale-110 transition-transform">{prog.icon}</div>
                    <h3 className="text-2xl font-bold text-[#001F3F] mb-3">{prog.name}</h3>
                    <p className="text-gray-500 text-sm mb-6">{prog.desc}</p>
                    <span className="mt-auto bg-blue-600 text-white px-6 py-2 rounded-full font-bold text-sm">View Details</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        );
      case '#/services':
        return (
          <div className="pt-40 pb-20 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <h1 className="text-4xl font-bold text-[#001F3F] mb-8">Our Professional Services</h1>
              <p className="text-gray-500 mb-12 max-w-2xl mx-auto">We offer a comprehensive range of services to support your study abroad journey.</p>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { id: 'online-counselling', title: 'Online Counselling' },
                  { id: 'admission', title: 'Admission Counselling' },
                  { id: 'visa', title: 'Student Visa Services' },
                  { id: 'personality-test', title: 'Personality Assessment' }
                ].map(svc => (
                  <a href={`#/services/${svc.id}`} key={svc.id} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 hover:shadow-md transition-all flex flex-col items-center group">
                    <h3 className="text-xl font-bold text-[#001F3F] mb-4 text-center">{svc.title}</h3>
                    <span className="text-blue-600 font-bold group-hover:underline mt-auto">Learn More →</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return <Home />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-900">
      <Navbar />
      <div className="flex-grow">
        {renderPage()}
      </div>
      <Footer />
    </div>
  );
};

export default App;
