
import React from 'react';
import { SCHOLARSHIPS, SCHOLARSHIP_OVERVIEW } from '../constants';
import { 
  CheckCircle2, 
  ArrowRight, 
  GraduationCap, 
  Globe, 
  Search, 
  ChevronRight,
  ShieldCheck,
  Building2,
  Users,
  Award,
  CircleDollarSign,
  Briefcase
} from 'lucide-react';
import ConsultationForm from '../components/ConsultationForm';

const Scholarships: React.FC = () => {
  return (
    <main className="min-h-screen pt-20 bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#001F3F] pt-24 pb-32 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <Globe className="w-[800px] h-[800px] absolute -top-40 -right-40" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-blue-600/30 border border-blue-400/30 px-4 py-2 rounded-full text-blue-100 text-sm font-semibold mb-8 backdrop-blur-md">
              <GraduationCap size={18} />
              <span>Scholarship Destinations (Overview)</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold mb-8 leading-tight">
              {SCHOLARSHIP_OVERVIEW.hero.headline}
            </h1>
            <p className="text-xl text-blue-100/80 mb-10 leading-relaxed">
              {SCHOLARSHIP_OVERVIEW.hero.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#contact" 
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-500 transition-all shadow-xl shadow-blue-500/20"
              >
                {SCHOLARSHIP_OVERVIEW.hero.cta}
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* 2. POPULAR SCHOLARSHIP COUNTRIES */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#001F3F] mb-4">Popular Scholarship Countries</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Explore countries that offer significant financial support and high-quality education to international students.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SCHOLARSHIPS.map((scholarship) => (
              <div 
                key={scholarship.id} 
                className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col overflow-hidden"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={scholarship.image} 
                    alt={scholarship.country} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <h3 className="text-2xl font-bold text-[#001F3F] mb-3">{scholarship.country}</h3>
                  <p className="text-gray-500 text-sm mb-8 line-clamp-2">
                    {scholarship.description}
                  </p>
                  <div className="mt-auto">
                    <a 
                      href={`#/scholarships/${scholarship.id}`} 
                      className="inline-flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all"
                    >
                      View Scholarships <ChevronRight size={18} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TYPES OF SCHOLARSHIPS AVAILABLE */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#001F3F] mb-4">Types of Scholarships Available</h2>
            <p className="text-gray-500">A comprehensive range of funding options is available based on academic merit and financial need.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SCHOLARSHIP_OVERVIEW.types.map((type, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                <div className="text-blue-600 mb-4">
                   {i === 0 && <Globe size={24} />}
                   {i === 1 && <Building2 size={24} />}
                   {i === 2 && <Award size={24} />}
                   {i === 3 && <CircleDollarSign size={24} />}
                   {i === 4 && <ShieldCheck size={24} />}
                </div>
                <h4 className="text-lg font-bold text-[#001F3F] mb-3">{type.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{type.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHO CAN APPLY */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#001F3F] mb-8">Who Can Apply?</h2>
              <div className="space-y-6">
                {SCHOLARSHIP_OVERVIEW.whoCanApply.map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="bg-blue-50 w-10 h-10 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                      <Users size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#001F3F] mb-1">{item.label}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-50 p-8 rounded-[2.5rem] border border-gray-100">
              <p className="text-[#001F3F] font-medium text-center leading-relaxed">
                Scholarships provide a structured pathway for talented individuals to achieve their academic objectives regardless of financial barriers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY APPLY THROUGH US */}
      <section className="py-24 bg-[#001F3F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why Apply Through Us</h2>
            <p className="text-blue-100 opacity-70">Our consultancy provides methodical support for complex international applications.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SCHOLARSHIP_OVERVIEW.whyUs.map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-blue-400 mb-6 flex justify-center">
                  {i === 0 && <GraduationCap size={32} />}
                  {i === 1 && <Award size={32} />}
                  {i === 2 && <Briefcase size={32} />}
                  {i === 3 && <ShieldCheck size={32} />}
                </div>
                <h4 className="text-xl font-bold mb-3">{item.label}</h4>
                <p className="text-sm text-blue-100/60 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA SECTION */}
      <section id="contact" className="py-24 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-center lg:text-left">
              <h2 className="text-4xl font-bold text-[#001F3F] mb-6">Book a Free Scholarship Consultation</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Contact our professional advisors for a detailed review of your academic profile and scholarship eligibility. Our team provides factual information on available programs and application procedures. [CONTACT]
              </p>
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                <a href="#/contact" className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-500 transition-all shadow-xl shadow-blue-500/20">
                  Book a Free Consultation
                </a>
              </div>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-gray-100">
              <ConsultationForm title="Contact an Advisor" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Scholarships;
