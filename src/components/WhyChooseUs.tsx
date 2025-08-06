import {
  Shield,
  // Clock,
  // Globe,
  // Award,
  Users,
  // CheckCircle,
  Map,
  BadgeCheck,
  Globe2,
  Clock4,
} from "lucide-react";
// import { Link } from "react-router-dom";
import { useState } from "react";
import whatsappIcon from "./WhatsApp.svg";
import QuoteModal from "./QuoteForm";

const WhyChooseUs = () => {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const handleWhatsAppClick = () => {
    const whatsappURL = `https://wa.me/?text=Hi%20Linguaconsult%2C%20I%20need%20a%20quote`;
    window.open(whatsappURL, "_blank");
  };
  const features = [
    {
      icon: BadgeCheck,
      title: "ISO 9001:2015 Certified",
      description:
        "Recognized global certification that ensures consistent quality, customer satisfaction, and continual improvement in all processes.",
      highlight: "Quality Guaranteed",
    },
    {
      icon: Map,
      title: "60+ Languages Supported",
      description:
        "Professional translators with native fluency and subject-matter expertise in over 60 global and Indian languages.",
      highlight: "Linguistic Accuracy",
    },
    {
      icon: Globe2,
      title: "Global + Indian Reach",
      description:
        "24/7 availability across different time zones ensuring seamless international project coordination.",
      highlight: "24/7 Available",
    },
    {
      icon: Users,
      title: "Vetted Translators & Interpreters",
      description:
        "Only experienced and verified language professionals are assigned to ensure accuracy and reliability.",
      highlight: "Trusted Professionals",
    },
    {
      icon: Shield,
      title: "Certified Output & NDA Assurance",
      description:
        "All deliverables are certified, and we ensure complete confidentiality with strict NDA protocols.",
      highlight: "Secure & Certified",
    },
    {
      icon: Clock4,
      title: "Fast Turnaround + Live Support ",
      description:
        "Quick delivery options with real-time support from our team, ensuring a smooth and efficient experience.",
      highlight: "Speed with Support",
    },
  ];

  // const stats = [
  //   { number: "500+", label: "Projects Completed", icon: CheckCircle },
  //   { number: "60+", label: "Languages Supported", icon: Globe },
  //   { number: "24/7", label: "Customer Support", icon: Clock },
  //   { number: "100%", label: "Confidential", icon: Shield },
  // ];

  return (
    <>
      <section id="why-choose" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-blue-900">LingoQiao</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Industry-leading translation and interpretation services backed by
              certifications, expertise, and unwavering commitment to quality.
            </p>
          </div>

          {/* Stats Section */}
          {/* <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16 lg:mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-blue-900 group-hover:to-blue-700 transition-all duration-300">
                <stat.icon className="w-6 sm:w-8 h-6 sm:h-8 text-blue-700 group-hover:text-white transition-colors duration-300" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-blue-900 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium text-sm sm:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div> */}

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200 group"
              >
                {/* Highlight Badge */}
                <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-2 sm:px-3 py-1 rounded-full text-xs font-semibold">
                  {feature.highlight}
                </div>

                <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
                  <div className="w-12 sm:w-14 h-12 sm:h-14 bg-gradient-to-br from-blue-900 to-blue-700 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200 flex-shrink-0">
                    <feature.icon className="w-6 sm:w-7 h-6 sm:h-7 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 text-center sm:text-left">
                    {feature.title}
                  </h3>
                </div>

                <p className="text-gray-600 leading-relaxed text-sm sm:text-base text-center sm:text-left">
                  {feature.description}
                </p>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-blue-900">
                      Learn More
                    </span>
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-900 transition-colors duration-200">
                      <svg
                        className="w-4 h-4 text-blue-700 group-hover:text-white transition-colors duration-200"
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
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 bg-gradient-to-r from-blue-900 to-blue-800 rounded-3xl p-12 text-center text-white">
            <h3 className="text-3xl font-bold mb-4">
              Ready to work with language experts who deliver?
            </h3>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              📩 Get a quick quote or message us on WhatsApp — we’ll reply
              within 1 hour (Mon–Sat).
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setIsQuoteModalOpen(true)}
                className="bg-white text-blue-900 px-8 py-4 rounded-xl hover:bg-gray-100 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl"
              >
                Get A Quick Quote
              </button>
              <button
                onClick={handleWhatsAppClick}
                className="border-2 border-white text-white px-8 py-4 rounded-xl hover:bg-white hover:text-blue-900 transition-all duration-200 font-semibold text-lg"
              >
                <img
                  src={whatsappIcon}
                  alt="WhatsApp"
                  className="inline-block w-6 h-6 mr-2 align-middle"
                />{" "}
                WhatsApp Us
              </button>
            </div>
          </div>
        </div>
      </section>
      <QuoteModal open={isQuoteModalOpen} onOpenChange={setIsQuoteModalOpen} />
    </>
  );
};

export default WhyChooseUs;
