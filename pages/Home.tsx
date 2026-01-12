import React from 'react';
import { 
  CheckCircle2, 
  ArrowRight, 
  Globe, 
  Users, 
  Award, 
  BookOpen, 
  Plane, 
  FileCheck,
  Star,
  Quote,
  Compass,
  GraduationCap
} from 'lucide-react';
import ConsultationForm from '../components/ConsultationForm';

const Home: React.FC = () => {
  const destinations = [
    { name: 'Australia', id: 'aus', image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80&w=800' },
    { name: 'UK', id: 'uk', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=800' },
    { name: 'Canada', id: 'can', image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&q=80&w=800' },
    { name: 'USA', id: 'usa', image: 'https://images.unsplash.com/photo-1485871981535-5be84380f471?auto=format&fit=crop&q=80&w=800' },
  ];

  return (
    <main className="min-h-screen font-sans text-gray-800 bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                <Star size={14} className="fill-current" /> 
                Honest & Transparent Guidance
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-[#001F3F] leading-tight mb-6">
                The Right Path to <br/>
                <span className="text-blue-600">Global Education</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We simplify your study abroad journey with honest advice, personalized counseling, and unwavering support. No hidden fees, just your future in focus.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#contact" 
                  className="inline-flex justify-center items-center px-8 py-4 bg-[#001F3F] text-white font-bold rounded-lg hover:bg-blue-900 transition-colors shadow-lg hover:shadow-xl"
                >
                  Book a Free Consultation
                </a>
                <a 
                  href="#/success-stories" 
                  className="inline-flex justify-center items-center px-8 py-4 bg-white text-[#001F3F] border border-gray-200 font-bold rounded-lg hover:bg-gray-50 transition-colors"
                >
                  View Success Stories
                </a>
              </div>
              <div className="mt-10 flex items-center gap-8 text-sm font-medium text-gray-500">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-green-600" /> 10+ Years Experience
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-green-600" /> 100% Visa Success Rate (2023)
                </div>
              </div>
            </div>
            
            {/* Hero Image - Clean & Realistic */}
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-gray-100 relative">
                <img 
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000" 
                  alt="Student discussing with counsellor" 
                  className="w-full h-full object-cover"
                />
                {/* Subtle overlay gradient for text readability if needed, but keeping it clean for now */}
              </div>
              {/* Decorative minimal element */}
              <div className="absolute -z-10 top-10 -right-10 w-full h-full border-2 border-blue-100 rounded-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY STUDENTS TRUST US */}
      <section className="py-24 bg-blue-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-[#001F3F] mb-4">Why Students Trust Us</h2>
            <p className="text-gray-600 text-lg">We believe in building relationships, not just processing files. Here is what sets us apart.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-700 mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold text-[#001F3F] mb-3">Student-First Approach</h3>
              <p className="text-gray-600 leading-relaxed">Your goals and budget come first. We only recommend universities that truly match your profile.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-700 mb-6">
                <FileCheck size={24} />
              </div>
              <h3 className="text-xl font-bold text-[#001F3F] mb-3">Complete Transparency</h3>
              <p className="text-gray-600 leading-relaxed">No hidden costs or false promises. We keep you informed at every single step of the process.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-700 mb-6">
                <Award size={24} />
              </div>
              <h3 className="text-xl font-bold text-[#001F3F] mb-3">Proven Expertise</h3>
              <p className="text-gray-600 leading-relaxed">With over a decade of experience, our certified counsellors know exactly how to navigate complex visa rules.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STUDY DESTINATIONS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-[#001F3F] mb-4">Study Destinations</h2>
              <p className="text-gray-600">Explore opportunities in top educational hubs around the world.</p>
            </div>
            <a href="#/study-abroad" className="text-blue-700 font-bold hover:underline flex items-center gap-2 mt-4 md:mt-0">
              View All Countries <ArrowRight size={16} />
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.map((dest) => (
              <a key={dest.id} href={`#/study-abroad/${dest.id}`} className="group relative block aspect-[3/4] rounded-2xl overflow-hidden shadow-md">
                <img src={dest.image} alt={`Study in ${dest.name}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001F3F]/90 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 text-white">
                  <p className="text-sm font-medium opacity-90 mb-1">Study in</p>
                  <h3 className="text-2xl font-bold group-hover:translate-x-1 transition-transform">{dest.name}</h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICES OFFERED */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#001F3F] mb-4">How We Help You</h2>
            <p className="text-gray-600">Comprehensive support from your first question to your first day on campus.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-gray-100 flex gap-6">
              <div className="shrink-0 bg-blue-50 w-14 h-14 rounded-full flex items-center justify-center text-blue-600">
                <Compass size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#001F3F] mb-2">Career Counselling</h3>
                <p className="text-gray-600">We analyze your academic profile and career aspirations to recommend the best courses and universities for you.</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-100 flex gap-6">
              <div className="shrink-0 bg-blue-50 w-14 h-14 rounded-full flex items-center justify-center text-blue-600">
                <BookOpen size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#001F3F] mb-2">Test Preparation</h3>
                <p className="text-gray-600">Expert coaching for IELTS, PTE, and TOEFL with small batch sizes and personalized attention.</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-100 flex gap-6">
              <div className="shrink-0 bg-blue-50 w-14 h-14 rounded-full flex items-center justify-center text-blue-600">
                <FileCheck size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#001F3F] mb-2">Visa Assistance</h3>
                <p className="text-gray-600">Meticulous documentation review and interview preparation to maximize your visa success chances.</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-100 flex gap-6">
              <div className="shrink-0 bg-blue-50 w-14 h-14 rounded-full flex items-center justify-center text-blue-600">
                <Plane size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#001F3F] mb-2">Pre-Departure Support</h3>
                <p className="text-gray-600">From flight bookings to accommodation and networking with alumni, we get you ready for life abroad.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PROOF & OUTCOMES */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#001F3F] mb-6">Real Results, Real Stories</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                We take pride in the success of our students. Our outcomes speak for the quality of our guidance and dedication.
              </p>
              
              <div className="grid grid-cols-2 gap-8 mb-10">
                <div>
                  <p className="text-4xl font-bold text-blue-600 mb-1">1,500+</p>
                  <p className="text-gray-500 font-medium">Students Placed</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-blue-600 mb-1">98%</p>
                  <p className="text-gray-500 font-medium">Visa Success Rate</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-blue-600 mb-1">$2M+</p>
                  <p className="text-gray-500 font-medium">Scholarships Secured</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-blue-600 mb-1">15+</p>
                  <p className="text-gray-500 font-medium">Partner Countries</p>
                </div>
              </div>

              <a href="#/success-stories" className="text-[#001F3F] font-bold border-b-2 border-[#001F3F] pb-1 hover:text-blue-600 hover:border-blue-600 transition-colors">
                Read Student Testimonials
              </a>
            </div>
            
            <div className="relative">
              <div className="bg-blue-50 p-8 rounded-3xl relative">
                <Quote size={40} className="text-blue-200 absolute top-8 left-8" />
                <div className="relative z-10">
                  <p className="text-xl text-[#001F3F] font-medium leading-relaxed italic mb-6">
                    "San Marina made my dream of studying in Australia a reality. The team was incredibly supportive, handling everything from my university application to my visa documentation. I couldn't have done it without them."
                  </p>
                  <div className="flex items-center gap-4">
                    <img 
                      src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=200" 
                      alt="Student" 
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-bold text-[#001F3F]">Sarah Shrestha</p>
                      <p className="text-sm text-gray-500">Master's in IT, University of Sydney</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SIMPLE STEP-BY-STEP PROCESS */}
      <section className="py-24 bg-[#001F3F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Your Journey Made Simple</h2>
            <p className="text-blue-100/80">Five easy steps to your dream destination.</p>
          </div>

          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-white/10 -translate-y-1/2"></div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
              {[
                { step: "01", title: "Counselling", icon: <Users size={20} /> },
                { step: "02", title: "University Selection", icon: <GraduationCap size={20} /> },
                { step: "03", title: "Application", icon: <FileCheck size={20} /> },
                { step: "04", title: "Visa Processing", icon: <Globe size={20} /> },
                { step: "05", title: "Fly Away", icon: <Plane size={20} /> }
              ].map((item, index) => (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 mx-auto bg-[#002b55] rounded-full border-2 border-blue-400 flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors relative">
                    <span className="text-xl font-bold text-white">{item.step}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FINAL CALL-TO-ACTION / CONTACT FORM */}
      <section id="contact" className="py-24 bg-blue-50/50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#001F3F] mb-6">Ready to Start Your Journey?</h2>
            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Your dream university is waiting. Let's build your roadmap together with a free, no-obligation consultation.
            </p>
          </div>
          
          <ConsultationForm />
        </div>
      </section>
    </main>
  );
};

export default Home;
