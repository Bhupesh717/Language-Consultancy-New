import React, { useState, useEffect } from "react";
import { Star, Quote, ArrowLeft, ArrowRight } from "lucide-react";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Legal Director",
      company: "Global Law Associates",
      content:
        "LingoQiao provided exceptional certified translation for our complex legal documents. Their attention to detail and quick turnaround helped us close a major international deal.",
      rating: 5,
      image:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
    {
      name: "Michael Rodriguez",
      role: "Manufacturing Manager",
      company: "TechFlow Industries",
      content:
        "Outstanding interpretation service during our factory visits in China. The interpreter was professional, technically knowledgeable, and helped facilitate smooth negotiations.",
      rating: 5,
      image:
        "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
    {
      name: "Dr. Priya Sharma",
      role: "Clinical Research Director",
      company: "MedTech Solutions",
      content:
        "Their medical translation expertise is unmatched. LingoQiao handled our clinical trial documentation with precision and maintained strict confidentiality throughout.",
      rating: 5,
      image:
        "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
  ];

  const clientLogos = [
    { name: "TechCorp", logo: "TC" },
    { name: "Global Trade", logo: "GT" },
    { name: "LegalFirm", logo: "LF" },
    { name: "MedTech", logo: "MT" },
    { name: "ManufCo", logo: "MC" },
    { name: "ImportEx", logo: "IE" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section className=" bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            What Our <span className="text-blue-900">Clients Say</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Trusted by leading companies worldwide for critical translation and
            interpretation projects.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative bg-white rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-12 mb-16">
          <div className="absolute top-4 sm:top-6 left-4 sm:left-6">
            <Quote className="w-8 sm:w-12 h-8 sm:h-12 text-blue-200" />
          </div>

          <div className="flex items-center justify-between mb-8">
            <button
              onClick={prevTestimonial}
              className="w-10 sm:w-12 h-10 sm:h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-900 hover:text-white transition-all duration-200 group"
            >
              <ArrowLeft className="w-4 sm:w-5 h-4 sm:h-5" />
            </button>

            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentIndex ? "bg-blue-900" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-10 sm:w-12 h-10 sm:h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-900 hover:text-white transition-all duration-200 group"
            >
              <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
            </button>
          </div>

          <div className="text-center">
            <div className="flex justify-center mb-6">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 sm:w-6 h-5 sm:h-6 text-amber-400 fill-current"
                />
              ))}
            </div>

            <blockquote className="text-lg sm:text-xl lg:text-2xl text-gray-700 leading-relaxed mb-8 max-w-4xl mx-auto font-medium px-4">
              "{testimonials[currentIndex].content}"
            </blockquote>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <img
                src={testimonials[currentIndex].image}
                alt={testimonials[currentIndex].name}
                className="w-14 sm:w-16 h-14 sm:h-16 rounded-full object-cover shadow-lg"
              />
              <div className="text-center sm:text-left">
                <h4 className="text-lg sm:text-xl font-bold text-gray-900">
                  {testimonials[currentIndex].name}
                </h4>
                <p className="text-gray-600 text-sm sm:text-base">
                  {testimonials[currentIndex].role}
                </p>
                <p className="text-blue-900 font-semibold text-sm sm:text-base">
                  {testimonials[currentIndex].company}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Client Logos */}
        {/* <div className="text-center">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-8">
            Trusted by Industry Leaders
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 sm:gap-6 lg:gap-8 items-center">
            {clientLogos.map((client, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-200 border border-gray-100"
              >
                <div className="w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center mx-auto">
                  <span className="text-lg sm:text-xl font-bold text-gray-600">{client.logo}</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-500 mt-2">{client.name}</p>
              </div>
            ))}
          </div>
        </div> */}

        {/* Trust Indicators */}
        {/* <div className="mt-16 grid sm:grid-cols-3 gap-6 lg:gap-8 text-center">
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 lg:p-8 border border-blue-100">
            <div className="text-2xl sm:text-3xl font-bold text-blue-900 mb-2">500+</div>
            <p className="text-gray-600 font-medium text-sm sm:text-base">Projects Completed</p>
          </div>
          <div className="bg-gradient-to-br from-amber-50 to-white rounded-2xl p-6 lg:p-8 border border-amber-100">
            <div className="text-2xl sm:text-3xl font-bold text-amber-600 mb-2">99%</div>
            <p className="text-gray-600 font-medium text-sm sm:text-base">Client Satisfaction</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 lg:p-8 border border-green-100">
            <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-2">24h</div>
            <p className="text-gray-600 font-medium text-sm sm:text-base">Average Response Time</p>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default Testimonials;
