import React from 'react';
import { Send, Calculator, CheckCircle, Truck, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const HowItWorks = () => {
  const steps = [
    {
      icon: Send,
      title: 'Submit Request',
      description: 'Send us your documents or project details through our secure platform or direct contact.',
      details: ['Upload documents securely', 'Specify language pairs', 'Set project timeline', 'Add special requirements']
    },
    {
      icon: Calculator,
      title: 'Get Quote',
      description: 'Receive a detailed quote within 24 hours with transparent pricing and project timeline.',
      details: ['Competitive pricing', '24-hour response time', 'Transparent cost breakdown', 'No hidden fees']
    },
    {
      icon: CheckCircle,
      title: 'Approve Project',
      description: 'Review and approve the project scope, timeline, and terms to begin professional work.',
      details: ['Clear project scope', 'Agreed timeline', 'Quality standards', 'Payment terms']
    },
    {
      icon: Truck,
      title: 'Receive Delivery',
      description: 'Get your completed work delivered on time with quality assurance and formatting intact.',
      details: ['On-time delivery', 'Quality checked', 'Original formatting', 'Multiple file formats']
    },
    {
      icon: MessageSquare,
      title: 'Feedback & Support',
      description: 'Ongoing support with revisions, clarifications, and future project planning assistance.',
      details: ['Revision support', 'Quality guarantee', 'Future planning', '24/7 customer care']
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            How It <span className="text-blue-900">Works</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Simple, transparent process from initial request to final delivery. Professional service with clear communication at every step.
          </p>
        </div>

        <div className="relative">
          {/* Desktop Timeline */}
          <div className="hidden xl:block">
            <div className="flex justify-between items-center mb-16">
              {steps.map((step, index) => (
                <div key={index} className="relative flex flex-col items-center group">
                  <div className="w-16 lg:w-20 h-16 lg:h-20 bg-gradient-to-br from-blue-900 to-blue-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200 shadow-lg">
                    <step.icon className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <div className="w-8 h-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full mx-auto mb-4"></div>
                    <p className="text-gray-600 max-w-40 lg:max-w-48 leading-relaxed text-sm lg:text-base">
                      {step.description}
                    </p>
                  </div>

                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div className="absolute top-8 lg:top-10 left-16 lg:left-20 w-full h-1 bg-gradient-to-r from-blue-200 to-blue-300 -z-10"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile/Tablet Timeline */}
          <div className="xl:hidden space-y-8 lg:space-y-12">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start space-x-4 sm:space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-2xl flex items-center justify-center shadow-lg">
                    <step.icon className="w-6 sm:w-8 h-6 sm:h-8 text-white" />
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-1 h-12 sm:h-16 bg-gradient-to-b from-blue-300 to-blue-200 mx-auto mt-4 sm:mt-6"></div>
                  )}
                </div>
                <div className="flex-grow">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed text-sm sm:text-base">
                    {step.description}
                  </p>
                  <ul className="space-y-2">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center text-xs sm:text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-3"></div>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Details Cards for Desktop */}
          <div className="hidden xl:grid xl:grid-cols-5 gap-4 lg:gap-6 mt-8">
            {steps.map((step, index) => (
              <div key={index} className="bg-white rounded-xl p-4 lg:p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                <h4 className="font-semibold text-gray-900 mb-4 text-center text-sm lg:text-base">Key Features</h4>
                <ul className="space-y-2">
                  {step.details.map((detail, idx) => (
                    <li key={idx} className="flex items-center text-xs lg:text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></div>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-blue-50 rounded-3xl p-8 lg:p-12 border border-blue-100">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto px-4">
              Experience our streamlined process with a free quote. No commitment required, just professional service you can trust.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-gradient-to-r from-blue-900 to-blue-800 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl hover:from-blue-800 hover:to-blue-700 transition-all duration-200 font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl"
              >
                Start Your Project
              </Link>
              <a
                href="tel:+1234567890"
                className="border-2 border-blue-900 text-blue-900 px-6 sm:px-8 py-3 sm:py-4 rounded-xl hover:bg-blue-900 hover:text-white transition-all duration-200 font-semibold text-base sm:text-lg"
              >
                Call Us Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;