
import React from 'react';
import { 
  Target, 
  Eye, 
  ShieldCheck, 
  Users, 
  Award, 
  Globe, 
  Briefcase, 
  CheckCircle2,
  MapPin,
  Mail,
  Phone
} from 'lucide-react';

const About: React.FC = () => {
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
              <Award size={18} />
              <span>Certified Educational Consultants</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold mb-8 leading-tight">
              Empowering Nepali Students for Global Excellence
            </h1>
            <p className="text-xl text-blue-100/80 mb-10 leading-relaxed">
              San Marina Education Consultancy is a premier destination for students seeking international education. With over a decade of professional experience, we provide structured, factual, and transparent guidance for your academic journey abroad.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* 2. OUR STORY (History) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl font-bold text-[#001F3F] mb-6">Our Professional History</h2>
              <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                <p>
                  Established in Kathmandu, San Marina Education Consultancy was founded on the principles of academic integrity and student-centric service. We recognized the need for a consultancy that provides more than just visa processing—a partner that offers genuine career counseling.
                </p>
                <p>
                  Over the years, we have expanded our operations across major cities in Nepal and established a robust network of partner universities in Australia, UK, USA, Canada, and Europe. Our journey is defined by the thousands of successful students who are now contributing to global industries.
                </p>
                <p>
                  Today, we stand as one of Nepal's most trusted consultants, certified by international educational bodies and recognized for our high ethical standards.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" 
                alt="Professional consultation setting" 
                className="rounded-[3rem] shadow-2xl border-8 border-gray-50"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. MISSION, VISION, VALUES */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm text-center">
              <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center text-blue-600 mx-auto mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#001F3F] mb-4">Our Mission</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                To provide accessible, transparent, and expert educational services that enable Nepali students to achieve their full academic potential on a global stage.
              </p>
            </div>
            <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm text-center">
              <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center text-blue-600 mx-auto mb-6">
                <Eye size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#001F3F] mb-4">Our Vision</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                To become the primary bridge between ambitious Nepali students and world-class educational opportunities, recognized for integrity and excellence.
              </p>
            </div>
            <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm text-center">
              <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center text-blue-600 mx-auto mb-6">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#001F3F] mb-4">Core Values</h3>
              <ul className="text-gray-500 text-sm leading-relaxed space-y-2">
                <li>Integrity in every application.</li>
                <li>Absolute transparency in costs.</li>
                <li>Commitment to student success.</li>
                <li>Continuous professional development.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LEADERSHIP SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#001F3F] mb-4">Our Leadership Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Our organization is led by education experts with deep insights into international academic regulations.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { name: "Executive Director", title: "Senior Education Advisor", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400" },
              { name: "Managing Director", title: "Compliance & Strategy Head", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" },
              { name: "Operations Head", title: "Student Relations Manager", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400" }
            ].map((member, i) => (
              <div key={i} className="group text-center">
                <div className="relative mb-6 overflow-hidden rounded-[2.5rem] grayscale group-hover:grayscale-0 transition-all duration-500">
                  <img src={member.image} alt={member.name} className="w-full h-96 object-cover" />
                </div>
                <h4 className="text-xl font-bold text-[#001F3F] mb-1">{member.name}</h4>
                <p className="text-blue-600 font-semibold text-sm">{member.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ACCREDITATIONS & PARTNERSHIPS */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#001F3F] mb-4">Professional Certifications</h2>
            <p className="text-gray-600">We are certified and recognized by global educational authorities.</p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 hover:opacity-100 transition-opacity">
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-100 rounded-2xl flex items-center justify-center mb-4 mx-auto"><Award size={40} className="text-[#001F3F]" /></div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">QEAC Certified</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-100 rounded-2xl flex items-center justify-center mb-4 mx-auto"><Briefcase size={40} className="text-[#001F3F]" /></div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">British Council</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-100 rounded-2xl flex items-center justify-center mb-4 mx-auto"><Globe size={40} className="text-[#001F3F]" /></div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">ICEF Agency</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-100 rounded-2xl flex items-center justify-center mb-4 mx-auto"><CheckCircle2 size={40} className="text-[#001F3F]" /></div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">ECAN Member</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. OFFICE LOCATIONS */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-[#001F3F] mb-8">Where to Find Us</h2>
              <p className="text-gray-600 mb-10 text-lg leading-relaxed">
                Our main offices are located in accessible hubs across Nepal. Visit us for an in-person consultation with our certified advisors.
              </p>
              <div className="space-y-8">
                {[
                  { city: "Kathmandu (Main Office)", address: "New Baneshwor, Kathmandu", phone: "+977 1 4XXXXXX", email: "ktm@sanmarina.edu.np" },
                  { city: "Kathmandu (Branch)", address: "Tinkune, Kathmandu", phone: "+977 1 4YYYYYY", email: "tinkune@sanmarina.edu.np" },
                  { city: "Dang Office", address: "Ghorahi, Dang", phone: "+977 82 5ZZZZZZ", email: "dang@sanmarina.edu.np" }
                ].map((loc, i) => (
                  <div key={i} className="flex gap-6 items-start">
                    <div className="bg-white p-3 rounded-2xl text-blue-600 shadow-sm"><MapPin /></div>
                    <div>
                      <h4 className="font-bold text-[#001F3F] mb-1">{loc.city}</h4>
                      <p className="text-gray-500 text-sm mb-2">{loc.address}</p>
                      <div className="flex gap-4 text-xs font-semibold text-blue-600">
                        <span className="flex items-center gap-1"><Phone size={14} /> {loc.phone}</span>
                        <span className="flex items-center gap-1"><Mail size={14} /> {loc.email}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100 relative overflow-hidden">
               <div className="absolute inset-0 bg-[#001F3F]/5 flex items-center justify-center">
                 <p className="text-gray-400 font-bold uppercase tracking-widest">Interactive Map Placeholder</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CTA SECTION */}
      <section className="py-24 bg-[#001F3F]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-8">Discuss Your Global Education Strategy</h2>
          <p className="text-blue-100 text-lg mb-10">Our advisors are available for free profile assessments. Let's build your pathway to international success together.</p>
          <a href="#/contact" className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-500 transition-all shadow-xl shadow-blue-500/20 inline-block">
            Book a Free Consultation
          </a>
        </div>
      </section>
    </main>
  );
};

export default About;
