import React, { useState } from 'react';
import { Plus, Minus, HelpCircle, Clock, Shield, Users, FileText, Globe, Zap } from 'lucide-react';

const FAQ = () => {
    const [openItems, setOpenItems] = useState<number[]>([]);

    const toggleItem = (index: number) => {
        setOpenItems(prev =>
            prev.includes(index)
                ? prev.filter(item => item !== index)
                : [...prev, index]
        );
    };

    const faqCategories = [
        {
            icon: FileText,
            title: 'Translation Services',
            color: 'text-blue-600',
            faqs: [
                {
                    question: 'Do you work with native or certified translators?',
                    answer: 'Yes, we work exclusively with certified and qualified linguists who have domain expertise in their respective fields. All our translators are native speakers or have native-level proficiency, ensuring cultural accuracy and linguistic precision in every project.'
                },
                {
                    question: 'What types of documents can you translate?',
                    answer: 'We translate a wide range of documents including legal contracts, technical manuals, medical records, business correspondence, financial reports, academic transcripts, marketing materials, websites, and software interfaces. We handle both simple and complex documents across all industries.'
                },
                {
                    question: 'How do you ensure translation accuracy?',
                    answer: 'We follow a rigorous quality assurance process that includes initial translation by certified linguists, review by a second translator, proofreading by native speakers, and final quality checks. Our ISO 9001:2015 certification reflects our commitment to maintaining the highest standards.'
                }
            ]
        },
        {
            icon: Users,
            title: 'Interpretation Services',
            color: 'text-green-600',
            faqs: [
                {
                    question: 'Do you offer translation for exhibitions or factory visits?',
                    answer: 'Yes, we specialize in on-site interpretation for trade shows, factory visits, and B2B meetings. Our interpreters are experienced in technical terminology and industrial processes, ensuring smooth communication during audits, negotiations, and business discussions.'
                },
                {
                    question: 'Can you provide remote interpretation services?',
                    answer: 'Absolutely! We offer remote interpretation via video conferencing platforms like Zoom, Teams, and Webex. Our remote interpreters use professional equipment to ensure clear audio quality and seamless communication for virtual meetings and conferences.'
                },
                {
                    question: 'What\'s the difference between consecutive and simultaneous interpretation?',
                    answer: 'Consecutive interpretation involves the interpreter speaking after the speaker pauses, ideal for small meetings and negotiations. Simultaneous interpretation happens in real-time with the interpreter speaking while the original speaker continues, typically used for large conferences and events.'
                }
            ]
        },
        {
            icon: Clock,
            title: 'Timing & Delivery',
            color: 'text-orange-600',
            faqs: [
                {
                    question: 'How quickly can I get a translation or interpreter assigned?',
                    answer: 'For most projects, we provide a detailed quote within 24 hours and can begin work immediately after confirmation. For urgent projects, we offer same-day interpretation services and express translation with delivery within 24-48 hours, depending on document length and complexity.'
                },
                {
                    question: 'Do you offer weekend and holiday services?',
                    answer: 'Yes, we provide 24/7 global support including weekends and holidays. Our express delivery service is available for urgent projects, and we can arrange interpretation services even on short notice for critical business meetings.'
                },
                {
                    question: 'What factors affect project turnaround time?',
                    answer: 'Turnaround time depends on document length, complexity, language pair, subject matter specialization, and current workload. Standard projects typically take 3-5 business days, while express services can deliver within 24-48 hours.'
                }
            ]
        },
        {
            icon: Shield,
            title: 'Security & Confidentiality',
            color: 'text-purple-600',
            faqs: [
                {
                    question: 'Is my content kept confidential?',
                    answer: 'Absolutely. As an ISO 9001:2015 certified firm, we ensure complete confidentiality and secure handling of all materials. We sign non-disclosure agreements (NDAs) when required and follow strict data protection protocols to safeguard your sensitive information.'
                },
                {
                    question: 'How do you handle sensitive documents?',
                    answer: 'Sensitive documents are handled through secure, encrypted channels. We use secure file transfer protocols, maintain strict access controls, and our linguists sign confidentiality agreements. All project files are securely stored and deleted after project completion as per your requirements.'
                },
                {
                    question: 'Are your interpreters bound by confidentiality agreements?',
                    answer: 'Yes, all our interpreters are bound by strict confidentiality agreements and professional codes of ethics. They understand the sensitive nature of business discussions and are trained to maintain complete discretion regarding all information shared during interpretation sessions.'
                }
            ]
        },
        {
            icon: Globe,
            title: 'Languages & Localization',
            color: 'text-teal-600',
            faqs: [
                {
                    question: 'Which languages do you support?',
                    answer: 'We support 50+ languages including major business languages like Chinese (Mandarin), English, Hindi, Spanish, German, French, Japanese, Korean, Arabic, Russian, Portuguese, and many others. We can also arrange services for rare languages through our global network of certified linguists.'
                },
                {
                    question: 'What\'s the difference between translation and localization?',
                    answer: 'Translation converts text from one language to another, while localization adapts content culturally and contextually for specific markets. Localization includes cultural adaptation, local regulations compliance, currency conversion, date formats, and market-specific messaging.'
                },
                {
                    question: 'Do you provide cultural consulting along with translation?',
                    answer: 'Yes, our localization services include cultural consulting to ensure your content resonates with target audiences. We advise on cultural sensitivities, local business practices, and market preferences to help your message connect effectively with international markets.'
                }
            ]
        },
        {
            icon: Zap,
            title: 'Pricing & Process',
            color: 'text-red-600',
            faqs: [
                {
                    question: 'How do I request a quote?',
                    answer: 'Use the \'Get a Free Quote\' button on our homepage, fill out our contact form with project details, reach us directly via WhatsApp at +91 123 456 7890, or email us at info@lingoqiao.com. We\'ll respond within 24 hours with a detailed quote.'
                },
                {
                    question: 'How is translation pricing calculated?',
                    answer: 'Pricing is based on factors including word count, language pair, document complexity, subject matter specialization, turnaround time, and formatting requirements. We provide transparent, competitive pricing with no hidden fees.'
                },
                {
                    question: 'Do you offer discounts for large projects?',
                    answer: 'Yes, we offer volume discounts for large projects and long-term partnerships. We also provide special rates for non-profit organizations and educational institutions. Contact us to discuss your specific requirements and available discounts.'
                }
            ]
        }
    ];

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <HelpCircle className="h-16 w-16 text-blue-600 mx-auto mb-6" />
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Find answers to common questions about our translation and interpretation services.
                        Can't find what you're looking for? Contact our team for personalized assistance.
                    </p>
                </div>
            </section>

            {/* FAQ Categories */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {faqCategories.map((category, categoryIndex) => (
                        <div key={categoryIndex} className="mb-12">
                            <div className="flex items-center space-x-3 mb-8">
                                <category.icon className={`h-8 w-8 ${category.color}`} />
                                <h2 className="text-2xl font-bold text-gray-900">{category.title}</h2>
                            </div>

                            <div className="space-y-4">
                                {category.faqs.map((faq, faqIndex) => {
                                    const globalIndex = categoryIndex * 100 + faqIndex;
                                    const isOpen = openItems.includes(globalIndex);

                                    return (
                                        <div
                                            key={faqIndex}
                                            className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden"
                                        >
                                            <button
                                                onClick={() => toggleItem(globalIndex)}
                                                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-100 transition-colors"
                                            >
                                                <h3 className="text-lg font-semibold text-gray-900 pr-4">
                                                    {faq.question}
                                                </h3>
                                                {isOpen ? (
                                                    <Minus className="h-5 w-5 text-blue-600 flex-shrink-0" />
                                                ) : (
                                                    <Plus className="h-5 w-5 text-blue-600 flex-shrink-0" />
                                                )}
                                            </button>

                                            {isOpen && (
                                                <div className="px-6 pb-4">
                                                    <p className="text-gray-600 leading-relaxed">
                                                        {faq.answer}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Quick Contact */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Still Have Questions?</h2>
                    <p className="text-lg text-gray-600 mb-8">
                        Our expert team is here to help you with any specific questions about your project requirements.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="/contact"
                            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                        >
                            Contact Us
                        </a>
                        <a
                            href="https://wa.me/911234567890"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
                        >
                            WhatsApp Chat
                        </a>
                        <a
                            href="tel:+911234567890"
                            className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors"
                        >
                            Call Now
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default FAQ;