import { Target, Headphones, Globe, Film, Building, Brain } from "lucide-react";
import { Link } from "react-router-dom";

const Services = () => {
  const services = [
    {
      icon: Target,
      title: "Translation Services",
      description:
        "Certified, high-quality translations for legal, medical, technical, and marketing content — across 60+ languages.",
      features: [
        // "Legal document translation",
        // "Technical manuals",
        // "Medical records",
        // "Business contracts",
      ],
      linkText: "",
      linkTo: "",
    },
    {
      icon: Film,
      title: "Interpretation (On-Site & Remote)",
      description:
        "Book Mandarin, Japanese, Korean or any major foreign & Indian language interpreters for meetings, factory visits, or trade shows.",
      features: [
        // "Live interpretation",
        // "Factory visits",
        // "Trade meetings",
        // "Court proceedings",
      ],
      linkText: "",
      linkTo: "",
    },
    {
      icon: Headphones,
      title: "Subtitling & Voiceover",
      description:
        "Reach a global audience with professionally subtitled and dubbed video/audio content.",
      features: [
        // "Website localization",
        // "Software translation",
        // "Marketing materials",
        // "Product documentation",
      ],
      linkText: "",
      linkTo: "",
    },
    {
      icon: Globe,
      title: "Website & App Localization",
      description:
        "Adapt your product, website, or app for local markets — with cultural sensitivity and SEO-ready content.",
      features: [
        // "Legal expertise",
        // "Medical terminology",
        // "Technical specifications",
        // "Trade documentation",
      ],
      linkText: "View Full Services",
      linkTo: "/services",
    },
    {
      icon: Building,
      title: "Corporate Language Training",
      description:
        "Upskill your team with Mandarin or Japanese training — ideal for exporters, MNCs, and logistics firms.",
      features: [
        "Flexible schedules",
        "Delivered on-site or remotely",
        // "Quality guaranteed",
        // "Priority support",
      ],
      linkText: "Enquire About Training",
      linkTo: "/services/translation",
    },
    {
      icon: Brain,
      title: "Linguist Recruitment",
      description:
        "Hire trained language professionals for full-time roles in customer support, content, export ops & more.",
      features: [
        "Recruiters: Find vetted linguists",
        "Candidates: Apply for long-term language jobs",
        // "Time zone coverage",
        // "Quality assurance",
      ],
      linkText: "Hire a Linguist",
      linkTo: "/services/translation",
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our <span className="text-blue-900">Core Services</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Comprehensive language solutions delivered by certified
            professionals with industry expertise and ISO 9001:2015 quality
            standards.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white to-blue-50/30 rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200 group"
            >
              <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
                <div className="w-12 sm:w-14 h-12 sm:h-14 bg-gradient-to-br from-blue-900 to-blue-700 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200 flex-shrink-0">
                  <service.icon className="w-6 sm:w-7 h-6 sm:h-7 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 text-center sm:text-left">
                  {service.title}
                </h3>
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed text-sm sm:text-base text-center sm:text-left">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-center text-xs sm:text-sm text-gray-700"
                  >
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              {service.linkText && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <Link
                    to={service.linkTo}
                    className="text-blue-900 font-semibold hover:text-blue-700 transition-colors inline-flex items-center space-x-2 group-hover:space-x-3"
                  >
                    <span>{service.linkText}</span>
                    <svg
                      className="w-4 h-4 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
