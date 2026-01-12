import React from 'react';
import { Calendar, MapPin, Clock, ArrowRight } from 'lucide-react';
import ConsultationForm from '../components/ConsultationForm';

const EVENTS = [
  {
    id: 1,
    title: "Global Education Fair 2024",
    date: "March 15, 2024",
    time: "10:00 AM - 5:00 PM",
    location: "Everest Hotel, Kathmandu",
    description: "Meet representatives from over 50 universities across Australia, UK, USA, and Canada. Get on-spot assessment and scholarship information.",
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=800",
    status: "Upcoming"
  },
  {
    id: 2,
    title: "IELTS Masterclass Workshop",
    date: "March 20, 2024",
    time: "2:00 PM - 4:00 PM",
    location: "San Marina Head Office, Tinkune",
    description: "Free workshop on Writing and Speaking modules by British Council certified trainers. Limited seats available.",
    image: "https://images.unsplash.com/photo-1544531696-6019b846e4d7?auto=format&fit=crop&q=80&w=800",
    status: "Upcoming"
  },
  {
    id: 3,
    title: "Pre-Departure Briefing - Australia",
    date: "April 05, 2024",
    time: "11:00 AM - 2:00 PM",
    location: "Virtual (Zoom)",
    description: "Essential information for students departing for the July intake. Covers accommodation, banking, and cultural adaptation.",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800",
    status: "Registration Open"
  }
];

const Events: React.FC = () => {
  return (
    <main className="min-h-screen pt-20 bg-white">
      {/* Hero */}
      <section className="bg-[#001F3F] py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Upcoming Events & Seminars</h1>
          <p className="text-xl text-blue-100/80 max-w-2xl mx-auto">
            Join our exclusive events to meet university delegates, get expert guidance, and network with fellow students.
          </p>
        </div>
      </section>

      {/* Events List */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {EVENTS.map((event) => (
                <div key={event.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all flex flex-col md:flex-row">
                  <div className="md:w-1/3 h-48 md:h-auto">
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-4 mb-4">
                        <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                          {event.status}
                        </span>
                        <span className="text-gray-500 text-sm flex items-center gap-1">
                          <Calendar size={14} /> {event.date}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-[#001F3F] mb-3">{event.title}</h3>
                      <p className="text-gray-600 text-sm mb-6 leading-relaxed">{event.description}</p>
                    </div>
                    
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-gray-100">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-gray-500 text-sm">
                          <Clock size={14} className="text-blue-600" />
                          {event.time}
                        </div>
                        <div className="flex items-center gap-2 text-gray-500 text-sm">
                          <MapPin size={14} className="text-blue-600" />
                          {event.location}
                        </div>
                      </div>
                      <button className="bg-[#001F3F] text-white px-6 py-2 rounded-lg font-bold text-sm hover:bg-[#003366] transition-colors">
                        Register Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Sidebar Form */}
            <div className="lg:sticky lg:top-24 h-fit">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <h3 className="text-xl font-bold text-[#001F3F] mb-2">Can't make it to an event?</h3>
                <p className="text-gray-500 text-sm mb-6">Book a private consultation with our experts anytime.</p>
                <ConsultationForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Events;
