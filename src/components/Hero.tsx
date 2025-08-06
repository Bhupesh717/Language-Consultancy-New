import React from "react";
import { ArrowRight, Shield, Globe, Clock, Truck } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="pt-16 bg-gradient-to-br from-blue-50 via-white to-amber-50 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-blue-100 px-3 sm:px-4 py-2 rounded-full">
              <Shield className="w-4 h-4 text-blue-700" />
              <span className="text-blue-800 font-medium text-xs sm:text-sm">
                ISO 9001:2015 Certified
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
              Premium{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-700">
                Translation
              </span>{" "}
              & Interpretation Services
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Multilingual Language Solutions That Work — Fast. Translation,
              Interpretation, Subtitling & More — Powered by Expert Linguists
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/contact"
                className="bg-gradient-to-r from-blue-900 to-blue-800 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl hover:from-blue-800 hover:to-blue-700 transition-all duration-200 font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 group"
              >
                <span>Get a Quick Quote</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/contact"
                className="border-2 border-gray-300 text-gray-700 px-6 sm:px-8 py-3 sm:py-4 rounded-xl hover:border-blue-900 hover:text-blue-900 transition-all duration-200 font-semibold text-base sm:text-lg flex items-center justify-center"
              >
                Start Your Project
              </Link>
            </div>

            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 lg:space-x-8 pt-4 justify-center lg:justify-start">
              <div className="flex items-center space-x-2 text-sm sm:text-base">
                <Globe className="w-5 h-5 text-blue-700" />
                <span className="text-gray-700">60+ Languages</span>
              </div>
              <div className="flex items-center space-x-2 text-sm sm:text-base">
                <Shield className="w-5 h-5 text-blue-700" />
                <span className="text-gray-700"> NDA-Compliant</span>
              </div>
              <div className="flex items-center space-x-2 text-sm sm:text-base">
                <Truck className="w-5 h-5 text-blue-700" />
                <span className="text-gray-700">Fast Delivery</span>
              </div>
            </div>
          </div>

          <div className="relative mt-8 lg:mt-0">
            <div className="bg-gradient-to-br from-blue-900/10 to-amber-500/10 rounded-3xl p-4 sm:p-6 lg:p-8 backdrop-blur-sm">
              <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-md mx-auto lg:max-w-none">
                <img
                  src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Professional business interpretation meeting"
                  className="w-full h-48 sm:h-64 lg:h-80 object-cover"
                />
                <div className="p-4 sm:p-6 space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
                        Real-time Interpretation
                      </h3>
                      <p className="text-gray-600 text-xs sm:text-sm">
                        Professional meeting support
                      </p>
                    </div>
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  </div>
                  <div className="text-xs sm:text-sm text-gray-500">
                    Certified interpreters • Factory visits • Trade meetings •
                    Legal proceedings
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <div className="hidden sm:block absolute -top-2 sm:-top-4 -left-2 sm:-left-4 bg-white rounded-xl shadow-lg p-3 sm:p-4 animate-float">
              <div className="flex items-center space-x-2">
                <div className="w-6 sm:w-8 h-6 sm:h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <Shield className="w-3 sm:w-4 h-3 sm:h-4 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-xs sm:text-sm">
                    ISO Certified
                  </p>
                  <p className="text-xs text-gray-500 hidden sm:block">
                    Quality Assured
                  </p>
                </div>
              </div>
            </div>

            <div
              className="hidden sm:block absolute -bottom-2 sm:-bottom-4 -right-2 sm:-right-4 bg-white rounded-xl shadow-lg p-3 sm:p-4 animate-float"
              style={{ animationDelay: "1s" }}
            >
              <div className="flex items-center space-x-2">
                <div className="w-6 sm:w-8 h-6 sm:h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Globe className="w-3 sm:w-4 h-3 sm:h-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-xs sm:text-sm">
                    Global Reach
                  </p>
                  <p className="text-xs text-gray-500 hidden sm:block">
                    Worldwide Service
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
