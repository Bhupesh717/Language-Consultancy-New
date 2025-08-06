import React from 'react';
import { Scale, Building, Cog, Heart, Monitor, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Industries = () => {
  const industries = [
    {
      icon: Scale,
      title: 'Legal & Immigration',
      description: 'Certified legal translation, court interpretation, immigration documents, and legal compliance support.',
      services: ['Court interpretation', 'Legal document translation', 'Immigration papers', 'Compliance documentation']
    },
    {
      icon: Building,
      title: 'Corporate & Trade',
      description: 'Business meeting interpretation, trade documentation, contract translation, and corporate communications.',
      services: ['Business meetings', 'Trade agreements', 'Corporate contracts', 'Financial documents']
    },
    {
      icon: Cog,
      title: 'Technical & Manufacturing',
      description: 'Technical manual translation, factory visit interpretation, engineering documentation, and safety protocols.',
      services: ['Technical manuals', 'Factory inspections', 'Engineering specs', 'Safety protocols']
    },
    {
      icon: Heart,
      title: 'Medical & Pharma',
      description: 'Medical record translation, pharmaceutical documentation, clinical trial support, and patient communication.',
      services: ['Medical records', 'Drug approvals', 'Clinical trials', 'Patient communication']
    },
    {
      icon: Monitor,
      title: 'IT & E-commerce',
      description: 'Software localization, e-commerce platform translation, technical support, and user interface adaptation.',
      services: ['Software localization', 'E-commerce platforms', 'Technical support', 'UI/UX translation']
    },
    {
      icon: MapPin,
      title: 'Embassy & Tourism',
      description: 'Embassy meeting interpretation, tourism documentation, diplomatic communications, and travel support.',
      services: ['Embassy meetings', 'Tourism materials', 'Diplomatic support', 'Travel documentation']
    },
  ];

  return (
    <section id="industries" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Industries <span className="text-blue-900">We Serve</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Tailored language solutions for diverse industries with specialized terminology and regulatory requirements.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-blue-200 group cursor-pointer"
            >
              <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
                <div className="w-14 sm:w-16 h-14 sm:h-16 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center group-hover:from-blue-900 group-hover:to-blue-700 transition-all duration-300 flex-shrink-0">
                  <industry.icon className="w-7 sm:w-8 h-7 sm:h-8 text-blue-700 group-hover:text-white transition-colors duration-300" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-blue-900 transition-colors text-center sm:text-left">
                    {industry.title}
                  </h3>
                </div>
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed text-sm sm:text-base text-center sm:text-left">
                {industry.description}
              </p>

              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900 text-xs sm:text-sm uppercase tracking-wide text-center sm:text-left">Key Services</h4>
                <div className="grid grid-cols-2 gap-2">
                  {industry.services.map((service, idx) => (
                    <div key={idx} className="flex items-center text-xs sm:text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></div>
                      {service}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Specialized Support</span>
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-2 h-2 bg-amber-400 rounded-full"></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Don't See Your Industry?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              We work with diverse sectors including NGO communication, government agencies, and specialized consulting.
              Contact us to discuss your specific industry requirements.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-900 to-blue-800 text-white px-6 py-3 rounded-xl hover:from-blue-800 hover:to-blue-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl"
            >
              <span>Discuss Your Needs</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Industries;