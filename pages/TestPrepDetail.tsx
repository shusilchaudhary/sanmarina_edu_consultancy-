
import React, { useState } from 'react';
import { TEST_PREP_PROGRAMS } from '../constants';
import { 
  ArrowLeft, 
  CheckCircle2, 
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  ShieldCheck,
  Target,
  Trophy,
  Users,
  Layout,
  HelpCircle,
  GraduationCap,
  // Fix: Add missing Globe import from lucide-react
  Globe
} from 'lucide-react';
import ConsultationForm from '../components/ConsultationForm';

interface TestPrepDetailProps {
  programId: string;
}

const TestPrepDetail: React.FC<TestPrepDetailProps> = ({ programId }) => {
  const program = TEST_PREP_PROGRAMS.find(p => p.id === programId);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (!program) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h1 className="text-2xl font-bold text-[#001F3F]">Program Not Found</h1>
        <a href="#/" className="text-blue-600 mt-4 inline-block underline">Back to Home</a>
      </div>
    );
  }

  const { content } = program;

  return (
    <main className="min-h-screen pt-20 bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative h-[550px] flex items-center overflow-hidden">
        <img 
          src={content.heroImage} 
          alt={program.name} 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#001F3F] via-[#001F3F]/90 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-2xl">
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              {content.heroHeadline}
            </h1>
            <p className="text-xl text-blue-100/90 mb-10 leading-relaxed">
              {content.heroSubheadline}
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="bg-[#0056b3] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#004494] transition-all flex items-center gap-2">
                Talk with an Expert <ArrowRight size={20} />
              </a>
              <a href="#contact" className="bg-white text-[#001F3F] px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all">
                Enroll Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE THIS PROGRAM */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#001F3F] mb-4">Why Choose Our {program.name} Program?</h2>
            <p className="text-gray-500">Excellence in training that delivers real-world outcomes.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.whyChoose.map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex gap-4 hover:shadow-md transition-shadow">
                <div className="bg-blue-50 w-10 h-10 rounded-lg flex items-center justify-center text-blue-600 shrink-0">
                  <CheckCircle2 size={20} />
                </div>
                <p className="text-gray-700 font-medium text-sm leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROGRAM OVERVIEW */}
      <section className="py-24 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-[#001F3F] border-l-4 border-blue-600 pl-6">Program Overview</h2>
              <p className="text-lg text-gray-600 leading-relaxed">{content.overview.description}</p>
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <h4 className="font-bold text-[#001F3F] flex items-center gap-2">
                    <Users size={18} className="text-blue-600" /> Who should take it
                  </h4>
                  <p className="text-sm text-gray-500">{content.overview.whoShouldTake}</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-bold text-[#001F3F] flex items-center gap-2">
                    <Globe size={18} className="text-blue-600" /> Recognition
                  </h4>
                  <p className="text-sm text-gray-500">{content.overview.recognition}</p>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 rounded-3xl p-12 text-center">
              <Trophy size={60} className="mx-auto text-blue-600 mb-6" />
              <h3 className="text-2xl font-bold text-[#001F3F] mb-4">Aim for the Top</h3>
              <p className="text-gray-600 mb-8">Join our elite training group and secure your spot in top-tier global institutions.</p>
              <div className="flex justify-center gap-4 text-[#001F3F] font-bold">
                <div className="bg-white px-4 py-2 rounded-lg">Band 7.5+ Target</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TRAINING STRUCTURE */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-[#001F3F] mb-4">Training Structure</h2>
            <p className="text-gray-600">{content.trainingStructure.methodology}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {content.trainingStructure.steps.map((step, i) => (
              <div key={i} className="relative group">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#001F3F] text-white flex items-center justify-center font-bold rounded-xl z-10 transition-transform group-hover:scale-110">
                  {i + 1}
                </div>
                <div className="bg-gray-50 p-8 rounded-2xl h-full pt-10 border border-gray-100 hover:border-blue-200 transition-colors">
                  <h4 className="font-bold text-[#001F3F] mb-3">{step.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. KEY FEATURES */}
      <section className="py-24 bg-[#001F3F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
                <Target className="text-blue-400" /> Key Features of Our Training
              </h2>
              <div className="space-y-6">
                {content.keyFeatures.map((feature, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="bg-blue-400/20 p-2 rounded-lg">
                      <ShieldCheck size={20} className="text-blue-400" />
                    </div>
                    <p className="text-lg text-blue-100/80">{feature}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl text-center">
                <p className="text-4xl font-bold mb-2">15+</p>
                <p className="text-sm text-blue-200 uppercase font-bold tracking-widest">Mock Tests</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl text-center">
                <p className="text-4xl font-bold mb-2">Unlimited</p>
                <p className="text-sm text-blue-200 uppercase font-bold tracking-widest">Library Access</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl text-center">
                <p className="text-4xl font-bold mb-2">Daily</p>
                <p className="text-sm text-blue-200 uppercase font-bold tracking-widest">Speaking Practice</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl text-center">
                <p className="text-4xl font-bold mb-2">Small</p>
                <p className="text-sm text-blue-200 uppercase font-bold tracking-widest">Batch Sizes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. EXAM / LANGUAGE FORMAT */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#001F3F] mb-4">Examination Format</h2>
            <p className="text-gray-500">Understand the structure of the test to prepare effectively.</p>
          </div>
          <div className="bg-white border border-gray-100 rounded-[2.5rem] shadow-sm overflow-hidden mb-12">
            <div className="grid lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-gray-100">
              {content.examFormat.sections.map((sec, i) => (
                <div key={i} className="p-10 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-2 mb-4">
                    <Layout size={20} className="text-blue-600" />
                    <h4 className="font-bold text-[#001F3F] uppercase tracking-wider text-xs">{sec.name}</h4>
                  </div>
                  <p className="text-2xl font-bold text-blue-600 mb-4">{sec.duration}</p>
                  <p className="text-sm text-gray-500">{sec.focus}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-12 text-sm font-bold text-[#001F3F]">
            <div className="flex items-center gap-2"><Clock className="text-blue-600" /> {content.examFormat.totalDuration}</div>
            <div className="flex items-center gap-2"><Trophy className="text-blue-600" /> {content.examFormat.scoring}</div>
            <div className="flex items-center gap-2"><Layout className="text-blue-600" /> {content.examFormat.mode}</div>
          </div>
        </div>
      </section>

      {/* 7. WHO THIS PROGRAM IS FOR */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-[#001F3F] mb-12 text-center">Who is this Program for?</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {content.whoIsItFor.map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl flex items-center gap-4 shadow-sm">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span className="font-medium text-[#001F3F]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. BEYOND TRAINING SUPPORT */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 rounded-[3rem] p-12 lg:p-20 relative overflow-hidden">
            <div className="absolute -bottom-10 -right-10 opacity-10">
              <GraduationCap size={300} />
            </div>
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-3xl font-bold text-[#001F3F] mb-8">Beyond Training: Our Support System</h2>
              <div className="grid sm:grid-cols-2 gap-8 mb-12">
                {content.beyondSupport.map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <CheckCircle2 size={20} className="text-[#0056b3] mt-1" />
                    <p className="text-gray-700 font-medium leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500 italic">We don't just teach languages; we build pathways to your future.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CONVERSION CTA SECTION */}
      <section id="contact" className="py-24 bg-[#001F3F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-white text-center lg:text-left">
              <h2 className="text-4xl font-bold mb-6">Talk to Our {program.name} Expert</h2>
              <p className="text-lg text-blue-100/80 mb-8 leading-relaxed">
                Confused about where to start? Our senior trainers are available for a free consultation to evaluate your English proficiency and suggest the right training path.
              </p>
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                <button className="bg-blue-500 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-400 transition-all shadow-xl shadow-blue-500/20">
                  Book Free Consultation
                </button>
              </div>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-gray-100">
              <ConsultationForm title={`Enquire for ${program.name}`} />
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <HelpCircle size={48} className="mx-auto text-blue-600 mb-4" />
            <h2 className="text-3xl font-bold text-[#001F3F]">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {content.faqs.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-white transition-all group"
                >
                  <span className="font-bold text-[#001F3F] group-hover:text-blue-600 transition-colors">{faq.question}</span>
                  {openFaq === i ? <ChevronUp size={20} className="text-blue-600" /> : <ChevronDown size={20} className="text-gray-400" />}
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 pt-2 text-gray-600 leading-relaxed text-sm animate-fade-in border-t border-gray-100/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default TestPrepDetail;
