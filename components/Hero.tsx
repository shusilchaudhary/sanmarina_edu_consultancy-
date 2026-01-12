
import React from 'react';
import { CheckCircle2, Star, Globe2, Trophy, Clock } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-white to-blue-50">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <path d="M0,200 Q100,0 200,200 T400,200" fill="none" stroke="#0056b3" strokeWidth="2" />
          <path d="M0,150 Q100,-50 200,150 T400,150" fill="none" stroke="#0056b3" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="z-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Star size={16} fill="currentColor" />
              <span>Nepal's Trusted Study Abroad Consultants</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-[#001F3F] leading-tight mb-6">
              Your Journey to <span className="text-[#0056b3]">Global Success</span> Starts Here
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              We guide Nepali students with end-to-end personalised services for global education and career success. Join thousands of students pursuing their dreams.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <a href="#/contact" className="bg-[#0056b3] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#004494] transition-all shadow-xl shadow-blue-200">
                Talk to an Expert
              </a>
              <a href="#/study-abroad" className="bg-white text-[#0056b3] border-2 border-blue-100 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all">
                Explore Destinations
              </a>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-sm text-gray-500 font-medium">
              <span className="flex items-center gap-1"><CheckCircle2 size={16} className="text-green-500" /> No Hidden Charges</span>
              <span className="flex items-center gap-1"><CheckCircle2 size={16} className="text-green-500" /> Certified Counsellors</span>
              <span className="flex items-center gap-1"><CheckCircle2 size={16} className="text-green-500" /> End-to-End Support</span>
            </div>
          </div>

          {/* Right Visuals */}
          <div className="relative group">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://picsum.photos/id/1/800/800" 
                alt="International Students" 
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            
            {/* Floating Cards */}
            <div className="absolute -top-6 -right-6 z-20 bg-white p-4 rounded-xl shadow-xl border border-gray-100 animate-bounce duration-[3000ms]">
              <div className="flex items-center gap-3">
                <div className="bg-blue-50 p-2 rounded-lg"><Trophy className="text-[#0056b3]" /></div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Experience</p>
                  <p className="text-sm font-bold text-[#001F3F]">10+ Years</p>
                </div>
              </div>
            </div>

            <div className="absolute top-1/2 -left-12 z-20 bg-white p-4 rounded-xl shadow-xl border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="bg-blue-50 p-2 rounded-lg"><Globe2 className="text-[#0056b3]" /></div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Network</p>
                  <p className="text-sm font-bold text-[#001F3F]">Global Education</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-4 z-20 bg-white p-4 rounded-xl shadow-xl border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="bg-blue-50 p-2 rounded-lg"><Clock className="text-[#0056b3]" /></div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Support</p>
                  <p className="text-sm font-bold text-[#001F3F]">24/7 Guidance</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
