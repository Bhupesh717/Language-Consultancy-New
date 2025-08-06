import React from 'react';
import { FileText, Headphones, Globe, Briefcase, Zap, Users, ArrowRight, CheckCircle, Award, Clock, Shield, MapPin, Monitor, Stethoscope, Factory, Building2, Scale } from 'lucide-react';
import Industries from '../components/Industries';
import { Link } from 'react-router-dom';

const Services = () => {
  const mainServices = [
    {
      icon: FileText,
      title: 'Certified Translation',
      description: 'Professional translation for legal, technical, medical, and business documents with certified accuracy and official recognition.',
      features: [
        'Legal document translation',
        'Technical manuals & specifications',
        'Medical records & pharmaceutical docs',
        'Business contracts & agreements',
        'Immigration documents',
        'Academic transcripts & certificates'
      ],
      pricing: 'Starting from ₹8/word',
      turnaround: '24-72 hours'
    },
    {
      icon: Headphones,
      title: 'On-site & Remote Interpretation',
      description: 'Real-time language support for meetings, factory visits, exhibitions, and business negotiations with professional interpreters.',
      features: [
        'Simultaneous interpretation',
        'Consecutive interpretation',
        'Factory visit support',
        'Trade meeting assistance',
        'Court proceedings',
        'Conference interpretation'
      ],
      pricing: 'Starting from ₹2,500/hour',
      turnaround: 'Same day booking'
    },
    {
      icon: Globe,
      title: 'Localization Services',
      description: 'Cultural and language adaptation of websites, software, and product materials for global markets with cultural sensitivity.',
      features: [
        'Website localization',
        'Software & app translation',
        'Marketing material adaptation',
        'Product documentation',
        'E-commerce platforms',
        'User interface translation'
      ],
      pricing: 'Custom quotes',
      turnaround: '5-10 business days'
    },
    {
      icon: Briefcase,
      title: 'Industry-Specific Language Support',
      description: 'Specialized language services tailored for sectors like law, pharma, engineering, and international trade with domain expertise.',
      features: [
        'Legal terminology expertise',
        'Medical & pharmaceutical terms',
        'Technical specifications',
        'Trade documentation',
        'Regulatory compliance',
        'Industry standards adherence'
      ],
      pricing: 'Premium rates apply',
      turnaround: 'Project-based'
    },
    {
      icon: Zap,
      title: 'Express Delivery',
      description: 'Faster turnaround options for urgent projects with guaranteed quality and same-day delivery without compromising standards.',
      features: [
        'Rush order processing',
        '24-hour delivery guarantee',
        'Quality assurance maintained',
        'Priority project handling',
        'Dedicated team assignment',
        'Real-time progress updates'
      ],
      pricing: '50% premium',
      turnaround: '2-24 hours'
    },
    {
      icon: Users,
      title: 'Multilingual Project Management',
      description: 'Coordinated handling of multi-language translation and interpretation across different time zones with dedicated support.',
      features: [
        'Multi-language coordination',
        'Cross-timezone management',
        'Quality assurance protocols',
        'Consistent terminology',
        'Project timeline management',
        'Regular progress reporting'
      ],
      pricing: 'Volume discounts',
      turnaround: 'Coordinated delivery'
    }
  ];

  const additionalServices = [
    {
      title: 'Document Formatting',
      description: 'Maintain original document layout and formatting',
      icon: '📄'
    },
    {
      title: 'Notarization Support',
      description: 'Assistance with document notarization requirements',
      icon: '✅'
    },
    {
      title: 'Apostille Services',
      description: 'International document authentication support',
      icon: '🌍'
    },
    {
      title: 'Confidentiality Guarantee',
      description: 'NDA and secure document handling protocols',
      icon: '🔒'
    }
  ];
  const industries = [
    {
      icon: Scale,
      title: 'Legal & Immigration',
      description: 'Certified translation of legal documents, immigration papers, and court interpretation services.',
      services: ['Contract translation', 'Immigration documents', 'Court interpretation', 'Legal consultation support']
    },
    {
      icon: Building2,
      title: 'Corporate & Trade',
      description: 'Business communication, trade documentation, and corporate meeting interpretation.',
      services: ['Business meetings', 'Trade documentation', 'Corporate communications', 'Negotiation support']
    },
    {
      icon: Factory,
      title: 'Technical & Manufacturing',
      description: 'Technical manual translation, factory visit interpretation, and engineering documentation.',
      services: ['Technical manuals', 'Factory audits', 'Engineering docs', 'Safety protocols']
    },
    {
      icon: Stethoscope,
      title: 'Medical & Pharma',
      description: 'Medical document translation, pharmaceutical documentation, and healthcare interpretation.',
      services: ['Medical records', 'Clinical trials', 'Regulatory docs', 'Patient consultation']
    },
    {
      icon: Monitor,
      title: 'IT & E-commerce',
      description: 'Software localization, website translation, and technical documentation for IT companies.',
      services: ['Software localization', 'Website translation', 'API documentation', 'User manuals']
    },
    {
      icon: MapPin,
      title: 'Embassy & Tourism',
      description: 'Embassy meeting interpretation, tourism material translation, and cultural adaptation.',
      services: ['Embassy meetings', 'Tourism materials', 'Cultural events', 'Government liaison']
    }
  ];
  const features = [
    {
      icon: Award,
      title: 'ISO 9001:2015 Certified',
      description: 'Global standard for quality management and client satisfaction'
    },
    {
      icon: Clock,
      title: '24/7 Global Support',
      description: 'Round-the-clock availability across all time zones'
    },
    {
      icon: Shield,
      title: 'Confidential & Secure',
      description: 'Complete data protection and confidentiality guarantee'
    },
    {
      icon: CheckCircle,
      title: 'Quality Assurance',
      description: 'Multi-level review process ensuring accuracy and precision'
    }
  ];
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-amber-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-700">Services</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Comprehensive language solutions delivered by certified professionals with industry expertise and ISO 9001:2015 quality standards.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-gradient-to-r from-blue-900 to-blue-800 text-white px-8 py-4 rounded-xl hover:from-blue-800 hover:to-blue-700 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl"
            >
              Get Free Quote
            </Link>
            <Link
              to="/pricing"
              className="border-2 border-blue-900 text-blue-900 px-8 py-4 rounded-xl hover:bg-blue-900 hover:text-white transition-all duration-200 font-semibold text-lg"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {mainServices.map((service, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-blue-50/30 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-xl flex items-center justify-center">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="text-sm font-semibold text-blue-900">{service.pricing}</span>
                      <span className="text-sm text-gray-600">• {service.turnaround}</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-3 mb-6">
                  <h4 className="font-semibold text-gray-900">What's Included:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="inline-flex items-center space-x-2 text-blue-900 font-semibold hover:text-blue-700 transition-colors group"
                >
                  <span>Get Quote</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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
              Additional <span className="text-blue-900">Support Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive support services to ensure your projects are handled with complete professionalism.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all duration-300">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Industries Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Industries <span className="text-blue-900">We Serve</span>
            </h2>
            <p className="text-xl text-gray-600">
              Specialized expertise across diverse sectors
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="hover-lift bg-white p-8 rounded-xl shadow-sm border border-gray-100"
              >
                <industry.icon className="h-12 w-12 text-blue-900 mb-6" />
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{industry.title}</h3>
                <p className="text-gray-600 mb-6">{industry.description}</p>
                <div className="space-y-2">
                  {industry.services.map((service, serviceIndex) => (
                    <div key={serviceIndex} className="flex items-center space-x-2 text-sm text-gray-700">
                      <div className="w-2 h-2 bg-blue-900 rounded-full flex-shrink-0"></div>
                      <span>{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-blue-900">Our Services</span>
            </h2>
            <p className="text-xl text-gray-600">
              Quality, reliability, and excellence in every project
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-blue-50 text-blue-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-blue-900">Quality Process</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every project follows our rigorous quality assurance process to ensure exceptional results.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Analysis', description: 'Document review and requirement analysis' },
              { step: '02', title: 'Assignment', description: 'Certified linguist with domain expertise' },
              { step: '03', title: 'Translation', description: 'Professional translation with quality checks' },
              { step: '04', title: 'Review', description: 'Multi-level quality assurance and proofreading' }
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <span className="text-white font-bold text-lg">{process.step}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{process.title}</h3>
                <p className="text-gray-600">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Get a free quote for your translation or interpretation needs. Professional service guaranteed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-900 px-8 py-4 rounded-xl hover:bg-gray-100 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl"
            >
              Get Free Quote
            </Link>
            <Link
              to="/pricing"
              className="border-2 border-white text-white px-8 py-4 rounded-xl hover:bg-white hover:text-blue-900 transition-all duration-200 font-semibold text-lg"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;