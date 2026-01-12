
import React, { useState } from 'react';
import { SCHOLARSHIPS } from '../constants';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Building2, 
  ClipboardCheck, 
  Coins, 
  ArrowRight,
  BookOpen,
  MapPin,
  TrendingUp,
  CreditCard,
  UserCheck,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  MessageCircle,
  Clock,
  ShieldCheck,
  Briefcase,
  ListChecks,
  FileSearch,
  Layout
} from 'lucide-react';
import ConsultationForm from '../components/ConsultationForm';

interface ScholarshipDetailProps {
  countryId: string;
}

const ScholarshipDetail: React.FC<ScholarshipDetailProps> = ({ countryId }) => {
  const scholarship = SCHOLARSHIPS.find(s => s.id === countryId);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (!scholarship) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h1 className="text-2xl font-bold text-[#001F3F]">Country Information Not Found</h1>
        <p className="text-gray-500 mt-2 mb-8">The requested destination scholarship data is currently being updated.</p>
        <a href="#/scholarships" className="bg-[#0056b3] text-white px-6 py-3 rounded-xl font-bold inline-block shadow-lg shadow-blue-100">
          Back to Scholarship Directory
        </a>
      </div>
    );
  }

  const { fullDetails } = scholarship;

  return (
    <main className="min-h-screen pt-20 bg-[#F9FBFF]">
      {/* Premium Hero Banner */}
      <section className="relative h-[450px] lg:h-[550px] flex items-center overflow-hidden">
        <img 
          src={scholarship.image} 
          alt={scholarship.country} 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#001F3F] via-[#001F3F]/80 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl">
            <a 
              href="#/scholarships" 
              className="inline-flex items-center gap-2 text-blue-300 mb-8 hover:text-white transition-colors font-semibold bg-white/10 px-4 py-2 rounded-full backdrop-blur-md"
            >
              <ArrowLeft size={18} /> Scholarship Directory
            </a>
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Study in <span className="text-blue-400">{scholarship.country}</span> <br />
              <span className="text-2xl lg:text-3xl font-light mt-4 block text-blue-100">Official Scholarship Guide</span>
            </h1>
            <p className="text-xl text-blue-100/90 mb-10 leading-relaxed max-w-2xl">
              {scholarship.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="bg-[#0056b3] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#004494] transition-all shadow-xl shadow-blue-500/20">
                Check Your Eligibility
              </a>
              <a href="#universities" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all">
                Browse Universities
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Bar */}
      {fullDetails?.stats && (
        <div className="bg-white border-b border-gray-100 shadow-sm sticky top-20 z-40 hidden lg:block">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between py-5">
              <div className="flex gap-12">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><CreditCard size={20} /></div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Tuition Fees</p>
                    <p className="text-sm font-bold text-[#001F3F]">{fullDetails.stats.tuition}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><MapPin size={20} /></div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Living Cost</p>
                    <p className="text-sm font-bold text-[#001F3F]">{fullDetails.stats.livingCost}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><TrendingUp size={20} /></div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Work Rights</p>
                    <p className="text-sm font-bold text-[#001F3F]">{fullDetails.stats.workRights}</p>
                  </div>
                </div>
              </div>
              <a href="#contact" className="bg-[#0056b3] text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-[#004494]">
                Enquire Now
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Layout */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12">
            
            {/* Main Content Column */}
            <div className="lg:col-span-8 space-y-16">
              
              {/* Overview & Why Study Here */}
              {fullDetails?.whyStudyHere && (
                <div>
                  <h2 className="text-3xl font-bold text-[#001F3F] mb-8 flex items-center gap-3">
                    <span className="w-1.5 h-8 bg-blue-600 rounded-full"></span>
                    Why Study in {scholarship.country}?
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {fullDetails.whyStudyHere.map((item, i) => (
                      <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex gap-4 hover:shadow-md transition-shadow">
                        <div className="bg-green-50 w-10 h-10 rounded-lg flex items-center justify-center text-green-600 shrink-0">
                          <CheckCircle2 size={20} />
                        </div>
                        <p className="text-gray-700 font-medium text-sm leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Coverage Highlight */}
              {fullDetails?.coverage && (
                <div className="bg-[#001F3F] rounded-[2.5rem] p-10 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-12 opacity-10"><Coins size={200} /></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="bg-blue-500/20 p-3 rounded-2xl"><Coins className="text-blue-400" /></div>
                      <h2 className="text-2xl font-bold">Cost & Coverage Details</h2>
                    </div>
                    <p className="text-blue-100 text-lg leading-relaxed max-w-2xl">
                      {fullDetails.coverage}
                    </p>
                  </div>
                </div>
              )}

              {/* Programs, Eligibility & Courses */}
              <div className="space-y-12">
                <div className="grid md:grid-cols-2 gap-12">
                   {fullDetails?.eligiblePrograms && (
                    <div>
                      <h3 className="text-xl font-bold text-[#001F3F] mb-6 flex items-center gap-2">
                        <Layout className="text-blue-600" /> Eligible Programs
                      </h3>
                      <ul className="space-y-3">
                        {fullDetails.eligiblePrograms.map((item, i) => (
                          <li key={i} className="flex gap-3 text-gray-600 text-sm font-medium items-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                   )}
                   {fullDetails?.popularCourses && (
                    <div>
                      <h3 className="text-xl font-bold text-[#001F3F] mb-6 flex items-center gap-2">
                        <BookOpen className="text-blue-600" /> Popular Fields
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {fullDetails.popularCourses.map((course, i) => (
                          <span key={i} className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold border border-blue-100">
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                   )}
                </div>

                {fullDetails?.eligibility && (
                  <div>
                    <h3 className="text-xl font-bold text-[#001F3F] mb-6 flex items-center gap-2">
                      <UserCheck className="text-blue-600" /> Eligibility Criteria
                    </h3>
                    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                      <ul className="grid md:grid-cols-2 gap-x-8 gap-y-4">
                        {fullDetails.eligibility.map((item, i) => (
                          <li key={i} className="flex gap-3 text-gray-600 text-sm leading-relaxed border-b border-gray-50 pb-3">
                            <ArrowRight size={14} className="text-blue-500 shrink-0 mt-1" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* Application Process Section */}
              {fullDetails?.process && (
                <div>
                  <h2 className="text-3xl font-bold text-[#001F3F] mb-8 flex items-center gap-3">
                    <span className="w-1.5 h-8 bg-blue-600 rounded-full"></span>
                    Application Process Overview
                  </h2>
                  <div className="relative">
                    <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-100 hidden sm:block"></div>
                    <div className="space-y-10">
                      {fullDetails.process.map((step, i) => (
                        <div key={i} className="flex flex-col sm:flex-row gap-6 relative">
                          <div className="w-16 h-16 rounded-2xl bg-white border-2 border-blue-500 text-blue-600 flex items-center justify-center font-bold text-xl shrink-0 z-10 shadow-lg shadow-blue-100">
                            {i + 1}
                          </div>
                          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex-grow hover:border-blue-200 transition-colors">
                            <p className="text-gray-700 font-semibold text-lg">{step}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Visa Requirements Section */}
              {fullDetails?.visaRequirements && (
                <div>
                  <h2 className="text-3xl font-bold text-[#001F3F] mb-8 flex items-center gap-3">
                    <span className="w-1.5 h-8 bg-blue-600 rounded-full"></span>
                    Visa Requirements
                  </h2>
                  <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-8 lg:p-12">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="bg-blue-50 p-4 rounded-2xl text-blue-600">
                        <ShieldCheck size={32} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-[#001F3F]">Essential Documents</h3>
                        <p className="text-gray-500 text-sm">Mandatory documentation for student visa processing.</p>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
                      {fullDetails.visaRequirements.map((req, i) => (
                        <div key={i} className="flex gap-4 group">
                          <div className="bg-blue-50/50 p-2 rounded-lg text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0 h-fit">
                            <ListChecks size={20} />
                          </div>
                          <p className="text-gray-600 text-sm leading-relaxed">{req}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Post-Study Opportunities */}
              {fullDetails?.postStudyWork && (
                <div>
                  <h2 className="text-3xl font-bold text-[#001F3F] mb-8 flex items-center gap-3">
                    <span className="w-1.5 h-8 bg-blue-600 rounded-full"></span>
                    Post-Study Opportunities
                  </h2>
                  <div className="bg-gradient-to-br from-white to-blue-50/30 rounded-[2rem] border border-blue-100 p-8 lg:p-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                      <Briefcase size={120} />
                    </div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="bg-[#001F3F] p-4 rounded-2xl text-white">
                          <TrendingUp size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-[#001F3F]">Career Pathways</h3>
                      </div>
                      <p className="text-gray-700 text-lg leading-relaxed mb-8">
                        {fullDetails.postStudyWork}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* FAQs */}
              {fullDetails?.faqs && fullDetails.faqs.length > 0 && (
                <div className="pt-8">
                  <h2 className="text-3xl font-bold text-[#001F3F] mb-8">Frequently Asked Questions</h2>
                  <div className="space-y-4">
                    {fullDetails.faqs.map((faq, i) => (
                      <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                        <button 
                          onClick={() => setOpenFaq(openFaq === i ? null : i)}
                          className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                        >
                          <span className="font-bold text-[#001F3F]">{faq.question}</span>
                          {openFaq === i ? <ChevronUp size={20} className="text-blue-600" /> : <ChevronDown size={20} className="text-gray-400" />}
                        </button>
                        {openFaq === i && (
                          <div className="px-6 pb-6 pt-2 text-gray-600 leading-relaxed text-sm animate-fade-in">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Sidebar Sticky Widgets */}
            <div className="lg:col-span-4 space-y-8">
              
              {/* Floating Contact Form */}
              <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-blue-500/10 border border-gray-100 p-8 sticky top-36">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-blue-600 p-2.5 rounded-xl text-white"><GraduationCap /></div>
                  <h3 className="text-xl font-bold text-[#001F3F]">Profile Assessment</h3>
                </div>
                <ConsultationForm title="Book a Free Consultation" />
              </div>

              {/* Universities List Widget */}
              {fullDetails?.universities && (
                <div id="universities" className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
                  <h3 className="text-xl font-bold text-[#001F3F] mb-6 flex items-center gap-2">
                    <Building2 size={22} className="text-blue-600" /> Partner Institutions
                  </h3>
                  <ul className="space-y-4">
                    {fullDetails.universities.map((uni, i) => (
                      <li key={i} className="flex items-center gap-3 text-gray-600 font-medium text-sm pb-4 border-b border-gray-50 last:border-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                        {uni}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>
          </div>
        </div>
      </section>

      {/* Trust Footer CTA */}
      <section className="py-24 bg-[#001F3F]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-8">Discuss Your Global Education Strategy</h2>
          <p className="text-blue-100 text-lg mb-10">Our advisors are available for free profile assessments. Let's build your pathway to international success together.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#/contact" className="bg-blue-500 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-400 transition-all">
              Book a Free Consultation
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ScholarshipDetail;
