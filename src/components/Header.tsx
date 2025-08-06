import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import whatsappIcon from "./WhatsApp.svg";

import {
  Languages,
  Menu,
  X,
  Globe,
  ChevronDown,
  MessageCircle,
} from "lucide-react";
import QuoteModal from "./QuoteForm";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const languages = [
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "zh", name: "中文", flag: "🇨🇳" },
    { code: "hi", name: "हिंदी", flag: "🇮🇳" },
    { code: "es", name: "Español", flag: "🇪🇸" },
    { code: "fr", name: "Français", flag: "🇫🇷" },
    { code: "de", name: "Deutsch", flag: "🇩🇪" },
    { code: "ja", name: "日本語", flag: "🇯🇵" },
    { code: "ko", name: "한국어", flag: "🇰🇷" },
    { code: "ar", name: "العربية", flag: "🇸🇦" },
    { code: "pt", name: "Português", flag: "🇵🇹" },
    { code: "ru", name: "Русский", flag: "🇷🇺" },
    { code: "it", name: "Italiano", flag: "🇮🇹" },
  ];

  const services = [
    { label: "Translation", href: "/services" },
    { label: "Interpretation", href: "/services" },
    { label: "Subtitling", href: "/services" },
    { label: "Localization", href: "/services" },
    { label: "Corporate Training", href: "/services" },
    { label: "Linguist Recruitment", href: "/services" },
  ];

  const changeLanguage = (langCode: string) => {
    const googleTranslateCombo = document.querySelector(
      ".goog-te-combo"
    ) as HTMLSelectElement;
    if (googleTranslateCombo) {
      googleTranslateCombo.value = langCode;
      googleTranslateCombo.dispatchEvent(new Event("change"));
    }
    setIsLanguageOpen(false);
  };

  const handleWhatsAppClick = () => {
    const whatsappURL = `https://wa.me/?text=Hi%20Linguaconsult%2C%20I%20need%20a%20quote`;
    window.open(whatsappURL, "_blank");
  };

  const menuItems = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-md" : "bg-white/95 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg flex items-center justify-center">
                <Languages className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">LingoQiao</h1>
                <p className="text-xs text-gray-600 -mt-1">
                  Premium Translation
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`transition-colors duration-200 font-medium text-sm xl:text-base ${
                    location.pathname === item.href
                      ? "text-blue-900 font-semibold"
                      : "text-gray-700 hover:text-blue-900"
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              {/* Services Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  onMouseEnter={() => setIsServicesOpen(true)}
                  className={`flex items-center space-x-1 transition-colors duration-200 font-medium text-sm xl:text-base ${
                    location.pathname.startsWith("/services")
                      ? "text-blue-900 font-semibold"
                      : "text-gray-700 hover:text-blue-900"
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isServicesOpen && (
                  <div
                    className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-200 py-2 z-50"
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    {services.map((service) => (
                      <Link
                        key={service.label}
                        to={service.href}
                        className="block px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-blue-900 transition-colors duration-200"
                        onClick={() => setIsServicesOpen(false)}
                      >
                        {service.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            {/* Right Side Actions */}
            <div className="hidden lg:flex items-center space-x-4">
              {/* Language Selector */}
              <div className="relative">
                <button
                  onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                  className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 border border-gray-200"
                >
                  <Globe className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">EN</span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-600 transition-transform duration-200 ${
                      isLanguageOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isLanguageOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-gray-200 py-2 z-50 max-h-80 overflow-y-auto">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang.code)}
                        className="w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors duration-200 flex items-center space-x-3"
                      >
                        <span className="text-lg">{lang.flag}</span>
                        <span className="text-sm font-medium text-gray-700">
                          {lang.name}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* WhatsApp Button */}
              <button
                onClick={handleWhatsAppClick}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white transition-colors duration-200"
                aria-label="Contact us on WhatsApp"
              >
                <img
                  src={whatsappIcon}
                  alt="WhatsApp"
                  className="w-5 sm:w-6 h-5 sm:h-6"
                />
              </button>

              {/* Quick Quote Button */}
              <button
                onClick={() => setIsQuoteModalOpen(true)}
                className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-4 xl:px-6 py-2 rounded-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl text-sm xl:text-base"
              >
                Quick Quote
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden border-t border-gray-200 py-4">
              <nav className="flex flex-col space-y-4">
                {menuItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.href}
                    className={`transition-colors duration-200 font-medium px-2 py-1 ${
                      location.pathname === item.href
                        ? "text-blue-900 font-semibold"
                        : "text-gray-700 hover:text-blue-900"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}

                {/* Mobile Services */}
                <div className="px-2">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="text-sm font-semibold text-gray-900">
                      Services
                    </span>
                  </div>
                  <div className="pl-4 space-y-2">
                    {services.map((service) => (
                      <Link
                        key={service.label}
                        to={service.href}
                        className="block text-sm text-gray-700 hover:text-blue-900 transition-colors duration-200 py-1"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        • {service.label}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Mobile Language Selector */}
                <div className="px-2 py-2">
                  <div className="flex items-center space-x-2 mb-3">
                    <Globe className="w-4 h-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-700">
                      Select Language
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {languages.slice(0, 8).map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          changeLanguage(lang.code);
                          setIsMenuOpen(false);
                        }}
                        className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 text-left"
                      >
                        <span className="text-sm">{lang.flag}</span>
                        <span className="text-xs font-medium text-gray-700">
                          {lang.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile WhatsApp Button */}
                <button
                  onClick={() => {
                    handleWhatsAppClick();
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center space-x-2 px-4 py-3 rounded-lg bg-green-500 hover:bg-green-600 text-white transition-colors duration-200 mx-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    Contact on WhatsApp
                  </span>
                </button>

                {/* Mobile Quick Quote */}
                <Link
                  to="/contact"
                  className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-3 rounded-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-200 font-semibold text-center mt-4 mx-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Quick Quote
                </Link>
              </nav>
            </div>
          )}
        </div>

        {/* Hidden Google Translate Element */}
        <div id="google_translate_element" style={{ display: "none" }}></div>
      </header>
      <QuoteModal open={isQuoteModalOpen} onOpenChange={setIsQuoteModalOpen} />
    </>
  );
};

export default Header;
