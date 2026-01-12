
import React from 'react';
import { DESTINATIONS } from '../constants';
import { ChevronRight } from 'lucide-react';

const DestinationsGrid: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#001F3F] mb-4">Popular Study Destinations</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Explore top global destinations where we have helped thousands of students secure admissions and scholarships.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DESTINATIONS.map((dest) => (
            <div key={dest.id} className="group cursor-pointer">
              <div className="relative rounded-2xl overflow-hidden h-64 mb-4 shadow-lg">
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold mb-1">{dest.name}</h3>
                  <p className="text-sm text-gray-200">{dest.description}</p>
                </div>
              </div>
              <a 
                href={`#/study-abroad/${dest.id}`} 
                className="inline-flex items-center gap-1 text-[#0056b3] font-semibold group-hover:gap-2 transition-all"
              >
                Talk to a Country Expert <ChevronRight size={18} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DestinationsGrid;
