import React, { useState } from 'react';
import { SERVICE_DETAILS } from '../constants';
import { ArrowRight, CheckCircle2, User, HelpCircle, FileText } from 'lucide-react';
import ConsultationForm from '../components/ConsultationForm';

interface ServiceDetailProps {
  serviceId: string;
}

const ServiceDetail: React.FC<ServiceDetailProps> = ({ serviceId }) => {
  const service = SERVICE_DETAILS.find(s => s.id === serviceId);

  if (!service) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h1 className="text-2xl font-bold text-[#001F3F]">Service Not Found</h1>
        <a href="#/" className="text-blue-600 mt-4 inline-block underline">Back to Home</a>
      </div>
    );
  }

  return (
    <main className="min-h-screen pt-20 bg-white">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center overflow-hidden">
        <img 
          src={service.heroImage} 
          alt={service.title} 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#001F3F]/80"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            {service.title}
          </h1>
          <p className="text-xl text-blue-100/90 max-w-2xl leading-relaxed">
            {service.description}
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left Content */}
            <div className="space-y-12">
              
              {/* Who It's For */}
              <div className="bg-blue-50 p-8 rounded-2xl border border-blue-100">
                <div className="flex items-center gap-3 mb-4">
                  <User className="text-blue-600" />
                  <h3 className="text-xl font-bold text-[#001F3F]">Who is this for?</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">{service.whoIsItFor}</p>
              </div>

              {/* Key Features */}
              <div>
                <h3 className="text-2xl font-bold text-[#001F3F] mb-6 flex items-center gap-2">
                  <CheckCircle2 className="text-blue-600" />
                  Key Features
                </h3>
                <div className="grid gap-4">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                      <div className="w-2 h-2 rounded-full bg-blue-600 mt-2.5 shrink-0"></div>
                      <p className="text-gray-700 text-lg">{feature}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Call to Action Text */}
              <div className="prose prose-lg text-gray-600">
                <p>
                  At San Marina Education Consultancy, we are committed to providing you with the highest quality service. 
                  Our team of experts is ready to assist you in achieving your study abroad goals.
                </p>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:sticky lg:top-24 h-fit">
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                <h3 className="text-2xl font-bold text-[#001F3F] mb-2">Get Started</h3>
                <p className="text-gray-500 mb-8">Fill out the form below to book this service.</p>
                <ConsultationForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#001F3F] py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to take the next step?</h2>
          <a href="#contact" className="inline-flex items-center gap-2 bg-white text-[#001F3F] px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all">
            Book a Free Consultation <ArrowRight size={20} />
          </a>
        </div>
      </section>
    </main>
  );
};

export default ServiceDetail;
