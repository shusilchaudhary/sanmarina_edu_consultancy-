
import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#001F3F] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-2xl inline-block">
              <img 
                src="/san_marina_logo.png" 
                alt="San Marina Education Consultancy" 
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Global education & career pathways made simple, transparent, and successful for Nepali students.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-[#0056b3] transition-colors"><Facebook size={18} /></a>
              <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-[#0056b3] transition-colors"><Instagram size={18} /></a>
              <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-[#0056b3] transition-colors"><Linkedin size={18} /></a>
              <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-[#0056b3] transition-colors"><Twitter size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#/about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#/study-abroad" className="hover:text-white transition-colors">Study Abroad</a></li>
              <li><a href="#/services" className="hover:text-white transition-colors">Our Services</a></li>
              <li><a href="#/success-stories" className="hover:text-white transition-colors">Success Stories</a></li>
              <li><a href="#/scholarships" className="hover:text-white transition-colors">Scholarships</a></li>
            </ul>
          </div>

          {/* Countries */}
          <div>
            <h4 className="text-lg font-bold mb-6">Destinations</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#/study-abroad/aus" className="hover:text-white transition-colors">Australia</a></li>
              <li><a href="#/study-abroad/uk" className="hover:text-white transition-colors">United Kingdom</a></li>
              <li><a href="#/study-abroad/can" className="hover:text-white transition-colors">Canada</a></li>
              <li><a href="#/study-abroad/usa" className="hover:text-white transition-colors">USA</a></li>
              <li><a href="#/study-abroad/eur" className="hover:text-white transition-colors">Europe</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex gap-3">
                <MapPin size={18} className="text-[#0056b3] shrink-0" />
                <span>Baneshwor, Kathmandu, Nepal</span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="text-[#0056b3] shrink-0" />
                <span>+977 1 4XXXXXX</span>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="text-[#0056b3] shrink-0" />
                <span>info@sanmarina.edu.np</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-medium">
          <p>© 2024 San Marina Education Consultancy. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Student Consent</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
