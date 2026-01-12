import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube, Linkedin } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    office: '',
    destination: '',
    year: '',
    intake: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    alert('Thank you for contacting San Marina Education Consultancy. We will get back to you shortly.');
  };

  return (
    <main className="min-h-screen pt-20 bg-white">
      {/* Hero */}
      <section className="bg-[#001F3F] py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-blue-100/80 max-w-2xl mx-auto">
            Visit our offices or send us a message. We are here to help you build your future.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-[#001F3F] mb-8">Get in Touch</h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                    <MapPin />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#001F3F] text-lg mb-1">Head Office</h3>
                    <p className="text-gray-600">Tinkune, Kathmandu, Nepal</p>
                    <p className="text-sm text-gray-500 mt-1">(Opposite to Kantipur Hospital)</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                    <MapPin />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#001F3F] text-lg mb-1">Branch Office</h3>
                    <p className="text-gray-600">Baneshwor, Kathmandu, Nepal</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                    <MapPin />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#001F3F] text-lg mb-1">Dang Branch</h3>
                    <p className="text-gray-600">Ghorahi, Dang, Nepal</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                    <Mail />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#001F3F] text-lg mb-1">Email Us</h3>
                    <a href="mailto:info@sanmarina.edu.np" className="text-blue-600 hover:underline">info@sanmarina.edu.np</a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                    <Clock />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#001F3F] text-lg mb-1">Office Hours</h3>
                    <p className="text-gray-600">Sunday - Friday: 10:00 AM – 6:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-12">
                <h3 className="font-bold text-[#001F3F] mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#1877F2] hover:text-white transition-all"><Facebook size={20} /></a>
                  <a href="#" className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#E4405F] hover:text-white transition-all"><Instagram size={20} /></a>
                  <a href="#" className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#000000] hover:text-white transition-all"><span className="font-bold text-xs">TikTok</span></a>
                  <a href="#" className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#FF0000] hover:text-white transition-all"><Youtube size={20} /></a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-50 p-8 md:p-10 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="text-2xl font-bold text-[#001F3F] mb-6">Send us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                    <input 
                      type="text" 
                      name="firstName" 
                      required 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="John"
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name</label>
                    <input 
                      type="text" 
                      name="lastName" 
                      required 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="Doe"
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                    <input 
                      type="email" 
                      name="email" 
                      required 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="john@example.com"
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone" 
                      required 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="+977 9800000000"
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nearest Office</label>
                  <select 
                    name="office" 
                    required 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white"
                    onChange={handleChange}
                  >
                    <option value="">Select Office</option>
                    <option value="Tinkune">Tinkune (Head Office)</option>
                    <option value="Baneshwor">Baneshwor Branch</option>
                    <option value="Ghorahi">Ghorahi (Dang)</option>
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Destination</label>
                    <select 
                      name="destination" 
                      required 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white"
                      onChange={handleChange}
                    >
                      <option value="">Select Country</option>
                      <option value="Australia">Australia</option>
                      <option value="UK">UK</option>
                      <option value="USA">USA</option>
                      <option value="Canada">Canada</option>
                      <option value="Europe">Europe</option>
                      <option value="Japan">Japan</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Year</label>
                    <select 
                      name="year" 
                      required 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white"
                      onChange={handleChange}
                    >
                      <option value="">Select Year</option>
                      <option value="2026">2026</option>
                      <option value="2027">2027</option>
                      <option value="2028">2028</option>
                      <option value="2029">2029</option>
                      <option value="2030">2030</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Intake</label>
                  <select 
                    name="intake" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white"
                    onChange={handleChange}
                  >
                    <option value="">Select Intake (Optional)</option>
                    <option value="Jan/Feb">Jan/Feb</option>
                    <option value="Mar/Apr">Mar/Apr</option>
                    <option value="May/Jun">May/Jun</option>
                    <option value="Jul/Aug">Jul/Aug</option>
                    <option value="Sep/Oct">Sep/Oct</option>
                    <option value="Nov/Dec">Nov/Dec</option>
                  </select>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
                >
                  Book Free Consultation
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
