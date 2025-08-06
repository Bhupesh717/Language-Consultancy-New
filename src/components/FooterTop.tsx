import React from "react";
import { Globe, FileText, MessageCircle } from "lucide-react";

function FooterTop() {
  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4  py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Trusted by Businesses Worldwide
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Delivering exceptional translation and localization services with
            proven results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <div className="group">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:bg-white/80 hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md group-hover:shadow-lg transition-all duration-300">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Global Reach
                  </h3>
                  <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full mt-2"></div>
                </div>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                Projects delivered to{" "}
                <span className="font-semibold text-blue-600">
                  7+ countries
                </span>{" "}
                across multiple continents
              </p>
            </div>
          </div>

          <div className="group">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:bg-white/80 hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl shadow-md group-hover:shadow-lg transition-all duration-300">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Extensive Experience
                  </h3>
                  <div className="h-1 w-12 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full mt-2"></div>
                </div>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                Over{" "}
                <span className="font-semibold text-teal-600">1,000 pages</span>{" "}
                translated and expertly proofread
              </p>
            </div>
          </div>

          <div className="group">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:bg-white/80 hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-br from-rose-500 to-rose-600 rounded-xl shadow-md group-hover:shadow-lg transition-all duration-300">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Trusted Partner
                  </h3>
                  <div className="h-1 w-12 bg-gradient-to-r from-rose-500 to-rose-600 rounded-full mt-2"></div>
                </div>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                Serving{" "}
                <span className="font-semibold text-rose-600">
                  exporters, founders
                </span>{" "}
                & language learners
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FooterTop;
