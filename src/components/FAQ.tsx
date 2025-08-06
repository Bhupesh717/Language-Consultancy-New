import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Link } from "react-router-dom";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "Do you offer certified translation for official use?",
      answer:
        "Yes. We provide certified PDF translations accepted for visas, education, and legal purposes.",
    },
    {
      question: "Can I book an interpreter for a factory visit in India?",
      answer:
        "Yes. Our team supports live interpretation for Chinese, Japanese, and Korean — on-site and remote.",
    },
    {
      question: "How fast is delivery?",
      answer:
        "Small projects (1–2 pages): 24–48 hours. Large files: depends on complexity and format.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked <span className="text-blue-900">Questions</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Get answers to common questions about our translation and
            interpretation services.
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-white to-gray-50 rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6 text-left flex justify-between items-center hover:bg-blue-50 transition-all duration-200"
              >
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0 w-6 sm:w-8 h-6 sm:h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  {openIndex === index ? (
                    <Minus className="w-3 sm:w-4 h-3 sm:h-4 text-blue-700" />
                  ) : (
                    <Plus className="w-3 sm:w-4 h-3 sm:h-4 text-blue-700" />
                  )}
                </div>
              </button>

              {openIndex === index && (
                <div className="px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6 border-t border-gray-100 bg-blue-50/30">
                  <p className="text-gray-700 leading-relaxed pt-4 text-sm sm:text-base">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 sm:p-8 border border-blue-100">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
              Still Have Questions?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto text-sm sm:text-base px-4">
              Our expert team is ready to help with your specific translation or
              interpretation needs. Contact us for personalized assistance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-gradient-to-r from-blue-900 to-blue-800 text-white px-4 sm:px-6 py-3 rounded-xl hover:from-blue-800 hover:to-blue-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl text-sm sm:text-base"
              >
                Contact Our Experts
              </Link>
              <a
                href="tel:+1234567890"
                className="border-2 border-blue-900 text-blue-900 px-4 sm:px-6 py-3 rounded-xl hover:bg-blue-900 hover:text-white transition-all duration-200 font-semibold text-sm sm:text-base"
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

export default FAQ;
