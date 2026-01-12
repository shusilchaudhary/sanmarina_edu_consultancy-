
import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { DESTINATIONS } from '../constants';

interface ConsultationFormProps {
  title?: string;
}

const ConsultationForm: React.FC<ConsultationFormProps> = ({ title = "Book a Free Consultation" }) => {
  const intakes = [
    "Summer 2024",
    "Fall 2024",
    "Winter 2025",
    "Spring 2025",
    "Fall 2025",
    "2026 and Beyond"
  ];

  return (
    <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-[#001F3F] mb-2">{title}</h3>
        <p className="text-gray-500 text-sm">Fill in your details and our experts will reach out to you.</p>
      </div>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">First Name</label>
            <input 
              type="text" 
              placeholder="e.g. Rahul" 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-[#0056b3] transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Last Name</label>
            <input 
              type="text" 
              placeholder="e.g. Sharma" 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-[#0056b3] transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Email Address</label>
            <input 
              type="email" 
              placeholder="rahul@example.com" 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-[#0056b3] transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Phone Number</label>
            <input 
              type="tel" 
              placeholder="+977 98XXXXXXXX" 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-[#0056b3] transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Preferred Destination</label>
            <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all">
              <option value="">Select Destination</option>
              {DESTINATIONS.map(dest => (
                <option key={dest.id} value={dest.id}>{dest.name}</option>
              ))}
              <option value="other">Other / Not Sure</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Preferred Intake</label>
            <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all">
              <option value="">Select Intake</option>
              {intakes.map(intake => (
                <option key={intake} value={intake}>{intake}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Nearest Office</label>
          <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all">
            <option>Baneshwor, Kathmandu</option>
            <option>Tinkune, Kathmandu</option>
            <option>Ghorahi, Dang</option>
          </select>
        </div>

        <button className="w-full bg-[#0056b3] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#004494] transition-all shadow-lg shadow-blue-100">
          Submit Enquiry
        </button>

        <div className="flex items-center justify-center gap-4 pt-4 text-xs font-medium text-gray-400">
          <span className="flex items-center gap-1"><ShieldCheck size={14} className="text-[#0056b3]" /> Your information is safe</span>
          <span className="flex items-center gap-1"><ShieldCheck size={14} className="text-[#0056b3]" /> Expert guidance only</span>
        </div>
      </form>
    </div>
  );
};

export default ConsultationForm;
