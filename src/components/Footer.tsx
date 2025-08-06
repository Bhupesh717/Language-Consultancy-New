import React from "react";
import {
  Languages,
  Mail,
  Phone,
  MapPin,
  Clock,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";
import { Link } from "react-router-dom";
import FooterTop from "./FooterTop";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    "Translation Services",
    "Subtitling & Voiceover",
    "Interpretation (On-Site & Remote)",
    "Website & App Localization",
    "Corporate Language Training",
    "Linguist Recruitment",
  ];

  const industries = [
    "Mandarin interpreter in Bangalore",
    "Japanese translation service India",
    "Certified translation Shanghai",
    "Korean interpretation Mumbai",
    "Chinese interpreter Delhi",
    "Legal translation UAE",
  ];

  return (
    <>
      <FooterTop />
      <footer
        id="contact"
        className="bg-gradient-to-b from-gray-900 to-gray-800 text-white"
      >
        <div className="max-w-7xl mx-auto px-4  py-12 lg:py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Company Info */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-400 rounded-lg flex items-center justify-center">
                  <Languages className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">LingoQiao</h1>
                  <p className="text-xs text-gray-400 -mt-1">
                    Premium Translation
                  </p>
                </div>
              </div>

              <p className="text-gray-300 leading-relaxed mb-6 text-sm sm:text-base">
                Linguaconsult provides Mandarin, Cantonese, and Japanese
                language support for clients in Bangalore, Delhi, Mumbai,
                Chennai, Shanghai, Dubai, and Frankfurt.
              </p>

              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Services */}
            <div className="sm:col-span-1">
              <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">
                Our Services
              </h3>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <Link
                      to="/services"
                      className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center space-x-2 text-sm sm:text-base"
                    >
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                      <span>{service}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industries */}
            <div className="sm:col-span-1">
              <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">
                Popular Search Terms:
              </h3>
              <ul className="space-y-3">
                {industries.map((industry, index) => (
                  <li key={index}>
                    <Link
                      to="/services"
                      className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center space-x-2 text-sm sm:text-base"
                    >
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                      <span>{industry}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">
                Get In Touch
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 sm:w-8 h-6 sm:h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-3 sm:w-4 h-3 sm:h-4" />
                  </div>
                  <div>
                    <p className="text-gray-300 text-sm sm:text-base">Email</p>
                    <a
                      href="mailto:info@lingoqiao.com"
                      className="text-white hover:text-blue-400 transition-colors text-sm sm:text-base"
                    >
                      info@lingoqiao.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 sm:w-8 h-6 sm:h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-3 sm:w-4 h-3 sm:h-4" />
                  </div>
                  <div>
                    <p className="text-gray-300 text-sm sm:text-base">Phone</p>
                    <a
                      href="tel:+911234567890"
                      className="text-white hover:text-blue-400 transition-colors text-sm sm:text-base"
                    >
                      +91 (123) 456-7890
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 sm:w-8 h-6 sm:h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-3 sm:w-4 h-3 sm:h-4" />
                  </div>
                  <div>
                    <p className="text-gray-300 text-sm sm:text-base">Office</p>
                    <p className="text-white text-sm sm:text-base">
                      Delhi • Mumbai • Bangalore
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 sm:w-8 h-6 sm:h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-3 sm:w-4 h-3 sm:h-4" />
                  </div>
                  <div>
                    <p className="text-gray-300 text-sm sm:text-base">Hours</p>
                    <p className="text-white text-sm sm:text-base">
                      24/7 Available
                    </p>
                  </div>
                </div>
              </div>

              {/* <div className="mt-8">
              <Link
                to="/contact"
                className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-4 sm:px-6 py-3 rounded-xl hover:from-blue-500 hover:to-blue-400 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl inline-block text-sm sm:text-base"
              >
                Get Free Quote
              </Link>
            </div> */}
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-gray-700 mt-12 lg:mt-16 pt-6 lg:pt-8">
            <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 lg:space-x-8 text-center sm:text-left">
                <p className="text-gray-400 text-sm sm:text-base">
                  © {currentYear} LingoQiao. All rights reserved.
                </p>
                <div className="flex items-center space-x-2 sm:space-x-4 text-xs sm:text-sm">
                  <Link
                    to="/privacy"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </Link>
                  <span className="text-gray-600">•</span>
                  <Link
                    to="/terms"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Terms of Service
                  </Link>
                  <span className="text-gray-600">•</span>
                  <Link
                    to="/faq"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    FAQs
                  </Link>
                </div>
              </div>

              <div className="flex items-center space-x-4 lg:space-x-6">
                <div className="flex items-center space-x-2 bg-gray-800 px-3 sm:px-4 py-2 rounded-lg">
                  <div className="w-4 sm:w-6 h-4 sm:h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-300">
                    ISO 9001:2015 Certified
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-gray-500 text-xs sm:text-sm italic">
                Looking to learn a language? We can connect you with trusted
                tutors upon request.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
