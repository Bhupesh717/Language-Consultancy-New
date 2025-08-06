"use client";

import { useState, useEffect } from "react";
import {
  Upload,
  Send,
  Globe,
  Clock,
  MapPin,
  User,
  Building,
  Mail,
  Phone,
  MessageSquare,
  X,
} from "lucide-react";

interface QuoteModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function QuoteModal({ open, onOpenChange }: QuoteModalProps) {
  const [formData, setFormData] = useState({
    service: "",
    language: "",
    urgency: "",
    mode: "",
    city: "",
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    if (open) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [open, onOpenChange]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    onOpenChange(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const CustomSelect = ({
    name,
    value,
    onChange,
    placeholder,
    options,
    required = false,
  }: {
    name: string;
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    options: { value: string; label: string }[];
    required?: boolean;
  }) => {
    const isOpen = openDropdown === name;

    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpenDropdown(isOpen ? null : name)}
          className="w-full px-3 py-2 text-left bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-gray-400 transition-colors"
        >
          <span className={value ? "text-gray-900" : "text-gray-500"}>
            {value
              ? options.find((opt) => opt.value === value)?.label
              : placeholder}
          </span>
          <svg
            className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setOpenDropdown(null);
                }}
                className="w-full px-3 py-2 text-left hover:bg-gray-100 focus:bg-gray-100 focus:outline-none transition-colors"
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
        <input type="hidden" name={name} value={value} required={required} />
      </div>
    );
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={() => onOpenChange(false)}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-blue-900">
            Request Your Quote
          </h2>
          <button
            onClick={() => onOpenChange(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Form */}
        <form
          name="quote-request"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
          className="p-6 pt-0 space-y-6"
        >
          <input type="hidden" name="form-name" value="quote-request" />
          <p hidden>
            <label>
              Don't fill this out: <input name="bot-field" />
            </label>
          </p>

          {/* Service Selection */}
          <div className="bg-white border border-gray-200 rounded-lg border-l-4 border-l-blue-500 shadow-sm">
            <div className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <Globe className="h-5 w-5 text-blue-500" />
                <label className="text-base font-semibold text-gray-900">
                  Select Service
                </label>
              </div>
              <CustomSelect
                name="service"
                value={formData.service}
                onChange={(value) => handleInputChange("service", value)}
                placeholder="-- Select Service --"
                required
                options={[
                  { value: "translation", label: "Translation" },
                  { value: "interpretation", label: "Interpretation" },
                  { value: "subtitling", label: "Subtitling / Voiceover" },
                  {
                    value: "localization",
                    label: "Website / App Localization",
                  },
                  { value: "training", label: "Corporate Language Training" },
                  { value: "recruitment", label: "Linguist Recruitment" },
                ]}
              />
            </div>
          </div>

          {/* Language and Urgency Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-gray-200 rounded-lg border-l-4 border-l-green-500 shadow-sm">
              <div className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquare className="h-5 w-5 text-green-500" />
                  <label className="text-base font-semibold text-gray-900">
                    Language Pair
                  </label>
                </div>
                <CustomSelect
                  name="language"
                  value={formData.language}
                  onChange={(value) => handleInputChange("language", value)}
                  placeholder="-- Select Language --"
                  required
                  options={[
                    { value: "english-chinese", label: "English – Chinese" },
                    { value: "english-japanese", label: "English – Japanese" },
                    { value: "english-korean", label: "English – Korean" },
                    { value: "english-hindi", label: "English – Hindi" },
                    { value: "english-tamil", label: "English – Tamil" },
                    { value: "custom", label: "Other (Specify in message)" },
                  ]}
                />
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg border-l-4 border-l-orange-500 shadow-sm">
              <div className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="h-5 w-5 text-orange-500" />
                  <label className="text-base font-semibold text-gray-900">
                    Timeline
                  </label>
                </div>
                <CustomSelect
                  name="urgency"
                  value={formData.urgency}
                  onChange={(value) => handleInputChange("urgency", value)}
                  placeholder="-- Select Timeline --"
                  required
                  options={[
                    { value: "urgent-24hr", label: "Urgent (within 24 hours)" },
                    { value: "normal-2days", label: "Normal (2–3 days)" },
                    { value: "flexible", label: "Flexible (more than 3 days)" },
                  ]}
                />
              </div>
            </div>
          </div>

          {/* Project Mode and City */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-gray-200 rounded-lg border-l-4 border-l-purple-500 shadow-sm">
              <div className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="h-5 w-5 text-purple-500" />
                  <label className="text-base font-semibold text-gray-900">
                    Project Mode
                  </label>
                </div>
                <CustomSelect
                  name="mode"
                  value={formData.mode}
                  onChange={(value) => handleInputChange("mode", value)}
                  placeholder="-- Select Mode --"
                  required
                  options={[
                    { value: "remote", label: "Remote / Online" },
                    {
                      value: "onsite",
                      label: "On-site (Interpreter or Training)",
                    },
                  ]}
                />
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg border-l-4 border-l-indigo-500 shadow-sm">
              <div className="p-4">
                <label className="text-base font-semibold text-gray-900 mb-3 block">
                  City (for on-site service)
                </label>
                <input
                  type="text"
                  name="city"
                  placeholder="E.g., Bangalore, Delhi, Shanghai"
                  value={formData.city}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
              </div>
            </div>
          </div>

          {/* File Upload */}
          <div className="bg-white border border-gray-200 rounded-lg border-l-4 border-l-teal-500 shadow-sm">
            <div className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <Upload className="h-5 w-5 text-teal-500" />
                <label className="text-base font-semibold text-gray-900">
                  Attach Sample File (optional)
                </label>
              </div>
              <input
                type="file"
                name="attachment"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-colors"
              />
            </div>
          </div>

          {/* Personal Information */}
          <div className="bg-white border border-gray-200 rounded-lg border-l-4 border-l-rose-500 shadow-sm">
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-900">
                <User className="h-5 w-5 text-rose-500" />
                Contact Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-1 mb-1">
                    <Building className="h-4 w-4" />
                    Company (optional)
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={(e) =>
                      handleInputChange("company", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-1 mb-1">
                    <Mail className="h-4 w-4" />
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-1 mb-1">
                    <Phone className="h-4 w-4" />
                    WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91-9876543210"
                    required
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Additional Details */}
          <div className="bg-white border border-gray-200 rounded-lg border-l-4 border-l-cyan-500 shadow-sm">
            <div className="p-4">
              <label className="text-base font-semibold text-gray-900 mb-3 block">
                Additional Details
              </label>
              <textarea
                name="message"
                rows={4}
                placeholder="Brief description of your project, domain, or any custom need..."
                value={formData.message}
                onChange={(e) => handleInputChange("message", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none transition-colors"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-900 to-blue-800 hover:from-blue-800 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2"
          >
            <Send className="h-5 w-5" />
            Get My Quote
          </button>
        </form>
      </div>
    </div>
  );
}
