
import React, { useEffect, useState } from 'react';
import { DESTINATIONS } from '../constants';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Building2, 
  BookOpen, 
  MapPin, 
  TrendingUp, 
  CreditCard, 
  ArrowRight,
  ShieldCheck,
  GraduationCap,
  MessageCircle,
  Clock,
  Briefcase,
  Globe,
  Star,
  Users
} from 'lucide-react';

interface StudyAbroadDetailProps {
  countryId: string;
}

const StudyAbroadDetail: React.FC<StudyAbroadDetailProps> = ({ countryId }) => {
  const [activeSection, setActiveSection] = useState('overview');
  const destination = DESTINATIONS.find(d => d.id === countryId);

  if (!destination || !destination.fullContent) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h1 className="text-2xl font-bold text-[#001F3F]">Destination Information Coming Soon</h1>
        <p className="text-gray-500 mt-2">We are currently updating our database for this country.</p>
        <a href="#/study-abroad" className="text-blue-600 mt-4 inline-block underline">Back to Destinations</a>
      </div>
    );
  }

  const { fullContent } = destination;

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 140; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  // ScrollSpy effect
  useEffect(() => {
    const handleScroll = () => {
      const sections = tabs.map(t => t.id);
      let current = '';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 180) { // Adjust threshold
            current = section;
          }
        }
      }
      if (current) setActiveSection(current);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const tabs = [
    { id: 'overview', label: 'Why Study', icon: <Globe size={18} /> },
    { id: 'cities', label: 'Cities', icon: <MapPin size={18} />, hidden: !fullContent.popularCities },
    { id: 'options', label: 'Study Options', icon: <BookOpen size={18} />, hidden: !fullContent.studyOptions },
    { id: 'costs', label: 'Costs', icon: <CreditCard size={18} /> },
    { id: 'career', label: 'Work & Career', icon: <Briefcase size={18} /> },
    { id: 'scholarships', label: 'Scholarships', icon: <GraduationCap size={18} /> },
    { id: 'admission', label: 'Requirements', icon: <CheckCircle2 size={18} /> },
    { id: 'process', label: 'Process', icon: <ShieldCheck size={18} /> },
    { id: 'why-us', label: 'Why San Marina', icon: <Users size={18} />, hidden: !fullContent.whyUs }
  ].filter(t => !t.hidden);

  return (
    <main className="min-h-screen pt-20 bg-[#F9FBFF]">
      <title>{fullContent.seoTitle}</title>

      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center overflow-hidden">
        <img 
          src={destination.image} 
          alt={destination.name} 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#001F3F] via-[#001F3F]/90 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl">
            <a 
              href="#/study-abroad" 
              className="inline-flex items-center gap-2 text-blue-300 mb-8 hover:text-white transition-colors font-semibold"
            >
              <ArrowLeft size={18} /> Back to Destinations
            </a>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              {fullContent.heroHeadline}
            </h1>
            <p className="text-xl text-blue-100/90 mb-10 leading-relaxed">
              {fullContent.heroSubHeadline}
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="bg-[#0056b3] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#004494] transition-all">
                Book Free Counselling
              </a>
              <a href="https://wa.me/9779800000000" target="_blank" rel="noreferrer" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all flex items-center gap-2">
                <MessageCircle size={20} /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Navigation */}
      <div className="bg-white border-b border-gray-100 shadow-sm sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto no-scrollbar gap-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => scrollToSection(tab.id)}
                className={`flex items-center gap-2 py-6 text-sm font-bold whitespace-nowrap border-b-2 transition-all ${
                  activeSection === tab.id 
                  ? 'border-blue-600 text-blue-600' 
                  : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12">
            
            {/* Main Content Area */}
            <div className="lg:col-span-8 space-y-20">
              
              {/* Overview / Why Study */}
              <div id="overview" className="scroll-mt-32">
                <h2 className="text-3xl font-bold text-[#001F3F] mb-6">Why Study in {destination.name}?</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {fullContent.whyStudy.map((point, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 flex gap-4 shadow-sm hover:shadow-md transition-shadow">
                      <CheckCircle2 size={24} className="text-green-500 shrink-0" />
                      <p className="text-gray-700 font-medium">{point}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Popular Cities */}
              {fullContent.popularCities && (
                <div id="cities" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-[#001F3F] mb-8">Popular Cities for Nepali Students</h2>
                  <div className="grid gap-6">
                    {fullContent.popularCities.map((city, i) => (
                      <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
                          <h3 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
                            <MapPin size={24} /> {city.name}
                          </h3>
                          <span className={`px-4 py-1 rounded-full text-sm font-bold ${city.cost === 'High' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                            {city.cost} Cost of Living
                          </span>
                        </div>
                        <p className="text-gray-700 mb-4">{city.description}</p>
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-500 bg-gray-50 p-4 rounded-xl">
                          <Briefcase size={16} />
                          <span className="text-[#001F3F]">Job Market:</span> {city.jobs}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Study Options */}
              {fullContent.studyOptions && (
                <div id="options" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-[#001F3F] mb-8">Study Options & Duration</h2>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {fullContent.studyOptions.map((opt, i) => (
                      <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-4">
                          <GraduationCap size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-[#001F3F] mb-2">{opt.degree}</h3>
                        <div className="text-sm text-gray-500 mb-4 font-semibold flex items-center gap-2">
                          <Clock size={16} /> {opt.duration}
                        </div>
                        <p className="text-gray-600 text-sm border-t border-gray-100 pt-4 mt-auto">
                          <span className="font-bold text-[#001F3F]">Requirement:</span> {opt.requirement}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Costs */}
              <div id="costs" className="scroll-mt-32">
                <h2 className="text-3xl font-bold text-[#001F3F] mb-4">Cost of Study (Nepali Context)</h2>
                <p className="text-gray-600 mb-8 bg-yellow-50 p-4 rounded-xl border border-yellow-100 text-sm inline-block">
                  <span className="font-bold text-yellow-800">Note:</span> Proper financial planning is important for Nepali students applying to the {destination.name}.
                </p>
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">Expense Type</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">Estimated Range</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {fullContent.costs.map((cost, i) => (
                        <tr key={i}>
                          <td className="px-6 py-6 font-bold text-[#001F3F]">{cost.item}</td>
                          <td className="px-6 py-6 text-blue-600 font-semibold">{cost.range}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Work & Career */}
              <div id="career" className="scroll-mt-32 space-y-12">
                <div>
                  <h2 className="text-3xl font-bold text-[#001F3F] mb-6">Part-Time Work Rights</h2>
                  <div className="bg-blue-600 rounded-3xl p-10 text-white relative overflow-hidden">
                    <TrendingUp size={150} className="absolute -bottom-10 -right-10 opacity-10" />
                    <p className="text-xl leading-relaxed font-medium relative z-10">
                      {fullContent.workRights}
                    </p>
                  </div>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-[#001F3F] mb-6">Post-Study Work (Graduate Route)</h2>
                  <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
                    <p className="text-gray-700 text-lg leading-relaxed mb-8">
                      {fullContent.postStudyWork}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="bg-blue-50 p-4 rounded-xl flex items-center gap-3">
                        <Clock className="text-blue-600" />
                        <span className="font-bold text-blue-900">2-3 Year Work Visa</span>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-xl flex items-center gap-3">
                        <Briefcase className="text-blue-600" />
                        <span className="font-bold text-blue-900">Career Growth</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Scholarships */}
              <div id="scholarships" className="scroll-mt-32">
                <h2 className="text-3xl font-bold text-[#001F3F] mb-6">Scholarships for Nepali Students</h2>
                <div className="space-y-4">
                  {fullContent.scholarships.map((s, i) => (
                    <div key={i} className="bg-green-50 p-6 rounded-2xl border border-green-100 flex gap-4">
                      <GraduationCap className="text-green-600 shrink-0" />
                      <p className="text-green-900 font-medium">{s}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Admission Requirements */}
              <div id="admission" className="scroll-mt-32">
                <div className="bg-[#001F3F] rounded-[2.5rem] p-10 text-white">
                  <h2 className="text-2xl font-bold mb-6">Entry Requirements from Nepal</h2>
                  <ul className="space-y-4">
                    {fullContent.admissionRequirements.map((req, i) => (
                      <li key={i} className="flex gap-3 text-blue-100">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0"></div>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Process */}
              <div id="process" className="scroll-mt-32">
                <h2 className="text-3xl font-bold text-[#001F3F] mb-8">Step-by-Step Process</h2>
                <div className="relative">
                  <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-100 hidden sm:block"></div>
                  <div className="space-y-10">
                    {fullContent.visaProcess.map((step, i) => (
                      <div key={i} className="flex flex-col sm:flex-row gap-6 relative">
                        <div className="w-16 h-16 rounded-2xl bg-white border-2 border-blue-500 text-blue-600 flex items-center justify-center font-bold text-xl shrink-0 z-10 shadow-lg shadow-blue-100">
                          {i + 1}
                        </div>
                        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex-grow">
                          <p className="text-gray-700 font-semibold leading-relaxed">{step}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Why Us */}
              {fullContent.whyUs && (
                <div id="why-us" className="scroll-mt-32">
                  <h2 className="text-3xl font-bold text-[#001F3F] mb-8">Why Choose San Marina Education?</h2>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {fullContent.whyUs.map((reason, i) => (
                      <div key={i} className="flex gap-4 items-start">
                        <div className="bg-blue-100 p-2 rounded-full text-blue-600 shrink-0">
                          <CheckCircle2 size={20} />
                        </div>
                        <p className="text-gray-700 font-medium">{reason}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Final CTA */}
              <div className="bg-gradient-to-br from-[#0056b3] to-[#001F3F] rounded-[2.5rem] p-12 text-center text-white shadow-2xl">
                <h3 className="text-3xl font-bold mb-6">Start your {destination.name} study journey with confidence.</h3>
                <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto">
                  Get honest advice and expert guidance right here in Nepal.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="#contact" className="bg-white text-[#001F3F] px-10 py-5 rounded-2xl font-bold text-xl hover:bg-blue-50 transition-all shadow-xl">
                    Book Free Counselling
                  </a>
                  <a href="https://wa.me/9779800000000" className="bg-transparent border-2 border-white/30 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-white/10 transition-all">
                    WhatsApp Us
                  </a>
                </div>
              </div>

            </div>

            {/* Sidebar Sticky Widgets */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-blue-500/10 border border-gray-100 p-8 sticky top-36 text-center">
                <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="text-blue-600" size={32} />
                </div>
                <h3 className="text-xl font-bold text-[#001F3F] mb-3">Have Questions?</h3>
                <p className="text-gray-600 text-sm mb-6">
                  Get expert guidance on universities, visas, and scholarships for {destination.name}.
                </p>
                <a 
                  href="#contact" 
                  className="block w-full bg-[#0056b3] text-white font-bold py-4 rounded-xl hover:bg-[#004494] transition-all shadow-lg hover:shadow-xl"
                >
                  Book Free Consultation
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default StudyAbroadDetail;
