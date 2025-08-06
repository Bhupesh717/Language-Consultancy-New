import React, { useState } from 'react';
import { CheckCircle, Star, Clock, Shield, Zap, Calculator } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const [selectedService, setSelectedService] = useState('translation');

  const translationPricing = [
    {
      name: 'Standard Translation',
      price: '₹8-12',
      unit: 'per word',
      turnaround: '3-5 business days',
      features: [
        'Professional certified translators',
        'Quality assurance review',
        'Standard formatting',
        'Email support',
        'Basic revision included'
      ],
      popular: false
    },
    {
      name: 'Premium Translation',
      price: '₹12-18',
      unit: 'per word',
      turnaround: '2-3 business days',
      features: [
        'Senior certified translators',
        'Two-level quality review',
        'Advanced formatting',
        'Priority support',
        'Multiple revisions',
        'Industry specialization'
      ],
      popular: true
    },
    {
      name: 'Express Translation',
      price: '₹18-25',
      unit: 'per word',
      turnaround: '24-48 hours',
      features: [
        'Expert translators',
        'Rush processing',
        'Premium formatting',
        '24/7 support',
        'Unlimited revisions',
        'Dedicated project manager',
        'Same-day delivery option'
      ],
      popular: false
    }
  ];

  const interpretationPricing = [
    {
      name: 'Consecutive Interpretation',
      price: '₹2,500-4,000',
      unit: 'per hour',
      turnaround: 'Same day booking',
      features: [
        'Professional interpreter',
        'Minimum 2-hour booking',
        'Local travel included',
        'Basic equipment',
        'Post-session summary'
      ],
      popular: false
    },
    {
      name: 'Simultaneous Interpretation',
      price: '₹4,000-6,000',
      unit: 'per hour',
      turnaround: '24-hour notice',
      features: [
        'Expert interpreter',
        'Professional equipment',
        'Technical setup',
        'Backup interpreter',
        'Full documentation',
        'Multi-language support'
      ],
      popular: true
    },
    {
      name: 'Remote Interpretation',
      price: '₹1,500-3,000',
      unit: 'per hour',
      turnaround: 'Immediate booking',
      features: [
        'Video/audio interpretation',
        'Platform setup assistance',
        'Recording available',
        'Screen sharing support',
        'Technical support',
        'Flexible scheduling'
      ],
      popular: false
    }
  ];

  const additionalServices = [
    { service: 'Document Formatting', price: '₹500-1,500', unit: 'per document' },
    { service: 'Notarization Support', price: '₹1,000-2,000', unit: 'per document' },
    { service: 'Apostille Services', price: '₹2,000-5,000', unit: 'per document' },
    { service: 'Rush Processing', price: '+50%', unit: 'of base price' },
    { service: 'Weekend/Holiday Work', price: '+25%', unit: 'of base price' },
    { service: 'Project Management', price: '₹5,000-15,000', unit: 'per project' }
  ];

  const factors = [
    {
      icon: Clock,
      title: 'Turnaround Time',
      description: 'Express delivery options available with premium pricing for urgent projects.'
    },
    {
      icon: Shield,
      title: 'Document Complexity',
      description: 'Technical, legal, and medical documents may require specialized expertise.'
    },
    {
      icon: Star,
      title: 'Language Pair',
      description: 'Common language pairs are more affordable than rare language combinations.'
    },
    {
      icon: Zap,
      title: 'Volume Discounts',
      description: 'Bulk projects and long-term contracts receive significant discounts.'
    }
  ];

  const currentPricing = selectedService === 'translation' ? translationPricing : interpretationPricing;

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-amber-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Transparent <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-700">Pricing</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Clear, competitive pricing for professional translation and interpretation services. No hidden fees, just quality you can trust.
          </p>
          <div className="inline-flex bg-white rounded-xl p-2 shadow-lg border border-gray-200">
            <button
              onClick={() => setSelectedService('translation')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${selectedService === 'translation'
                ? 'bg-blue-900 text-white shadow-md'
                : 'text-gray-600 hover:text-blue-900'
                }`}
            >
              Translation Services
            </button>
            <button
              onClick={() => setSelectedService('interpretation')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${selectedService === 'interpretation'
                ? 'bg-blue-900 text-white shadow-md'
                : 'text-gray-600 hover:text-blue-900'
                }`}
            >
              Interpretation Services
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {currentPricing.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg border-2 transition-all duration-300 hover:shadow-2xl ${plan.popular
                  ? 'border-blue-500 transform scale-105'
                  : 'border-gray-100 hover:border-blue-200'
                  }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-blue-900">{plan.price}</span>
                    <span className="text-gray-600 ml-2">{plan.unit}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{plan.turnaround}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 text-center block ${plan.popular
                    ? 'bg-gradient-to-r from-blue-900 to-blue-800 text-white hover:from-blue-800 hover:to-blue-700 shadow-lg hover:shadow-xl'
                    : 'border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white'
                    }`}
                >
                  Get Quote
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Additional <span className="text-blue-900">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive support services to complete your project requirements.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((service, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900">{service.service}</h3>
                  <div className="text-right">
                    <div className="text-xl font-bold text-blue-900">{service.price}</div>
                    <div className="text-sm text-gray-600">{service.unit}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Factors */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Pricing <span className="text-blue-900">Factors</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Several factors influence the final pricing of your translation or interpretation project.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {factors.map((factor, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <factor.icon className="w-8 h-8 text-blue-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{factor.title}</h3>
                <p className="text-gray-600 leading-relaxed">{factor.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volume Discounts */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Volume <span className="text-blue-900">Discounts</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Save more with larger projects and long-term partnerships.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { volume: '5,000+ words', discount: '5% OFF', description: 'Small bulk projects' },
              { volume: '10,000+ words', discount: '10% OFF', description: 'Medium projects' },
              { volume: '25,000+ words', discount: '15% OFF', description: 'Large projects' },
              { volume: 'Annual Contract', discount: '20% OFF', description: 'Long-term partnership' }
            ].map((tier, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all duration-300">
                <div className="text-2xl font-bold text-blue-900 mb-2">{tier.discount}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{tier.volume}</h3>
                <p className="text-gray-600 text-sm">{tier.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Calculator className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Need a Custom Quote?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Every project is unique. Contact us for a personalized quote based on your specific requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-900 px-8 py-4 rounded-xl hover:bg-gray-100 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl"
            >
              Get Custom Quote
            </Link>
            <a
              href="tel:+911234567890"
              className="border-2 border-white text-white px-8 py-4 rounded-xl hover:bg-white hover:text-blue-900 transition-all duration-200 font-semibold text-lg"
            >
              Call for Pricing
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;