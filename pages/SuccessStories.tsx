import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote, Star } from 'lucide-react';
import ConsultationForm from '../components/ConsultationForm';

const SuccessStories: React.FC = () => {
  return (
    <main className="min-h-screen pt-20 bg-white">
      {/* Hero */}
      <section className="bg-[#001F3F] py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Student Success Stories</h1>
          <p className="text-xl text-blue-100/80 max-w-2xl mx-auto">
            Join thousands of students who have achieved their study abroad dreams with San Marina.
          </p>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
            {TESTIMONIALS.map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.studentName} 
                    className="w-16 h-16 rounded-full object-cover border-2 border-blue-100"
                  />
                  <div>
                    <h3 className="font-bold text-[#001F3F] text-lg">{testimonial.studentName}</h3>
                    <p className="text-sm text-blue-600 font-semibold">{testimonial.university}</p>
                    <p className="text-xs text-gray-400">{testimonial.country}</p>
                  </div>
                </div>
                <div className="flex mb-4 text-yellow-400 gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <div className="relative flex-grow">
                  <Quote className="absolute -top-2 -left-2 text-blue-100 w-8 h-8 -z-10" />
                  <p className="text-gray-600 leading-relaxed italic relative z-10">
                    "{testimonial.text}"
                  </p>
                </div>
              </div>
            ))}
            
            {/* Placeholder Testimonials to fill the grid if needed */}
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col">
              <div className="flex items-center gap-4 mb-6">
                <img src="https://picsum.photos/id/66/100/100" alt="Student" className="w-16 h-16 rounded-full object-cover border-2 border-blue-100" />
                <div>
                  <h3 className="font-bold text-[#001F3F] text-lg">Priya Adhikari</h3>
                  <p className="text-sm text-blue-600 font-semibold">Seneca College</p>
                  <p className="text-xs text-gray-400">Canada</p>
                </div>
              </div>
              <div className="flex mb-4 text-yellow-400 gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-gray-600 leading-relaxed italic">
                "The visa process for Canada was so smooth. The team at San Marina helped me with every document. Highly recommended!"
              </p>
            </div>
            
             <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col">
              <div className="flex items-center gap-4 mb-6">
                <img src="https://picsum.photos/id/67/100/100" alt="Student" className="w-16 h-16 rounded-full object-cover border-2 border-blue-100" />
                <div>
                  <h3 className="font-bold text-[#001F3F] text-lg">Rahul Maharjan</h3>
                  <p className="text-sm text-blue-600 font-semibold">University of Tokyo</p>
                  <p className="text-xs text-gray-400">Japan</p>
                </div>
              </div>
              <div className="flex mb-4 text-yellow-400 gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-gray-600 leading-relaxed italic">
                "Japanese language classes were excellent. I cleared N4 and got my visa within 3 months. Arigato San Marina!"
              </p>
            </div>
          </div>

          <div className="bg-blue-600 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
             <div className="relative z-10 max-w-2xl mx-auto">
               <h2 className="text-3xl font-bold mb-6">Start Your Own Success Story</h2>
               <p className="text-blue-100 mb-8 text-lg">
                 Your dream university is just a consultation away. Let's build your future together.
               </p>
               <a href="#contact" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all inline-block">
                 Book Free Consultation
               </a>
             </div>
             {/* Background Pattern */}
             <div className="absolute top-0 left-0 w-full h-full opacity-10">
               <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
               <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
             </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default SuccessStories;
