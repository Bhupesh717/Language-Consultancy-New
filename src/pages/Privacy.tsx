import React from 'react';
import { Shield, Lock, Eye, UserCheck, Database, Globe } from 'lucide-react';

const Privacy = () => {
    const sections = [
        {
            icon: Database,
            title: 'Information We Collect',
            content: [
                'Personal information you provide when requesting quotes or services (name, email, phone, company)',
                'Project-related information including documents, specifications, and communication preferences',
                'Technical information such as IP address, browser type, and device information when you visit our website',
                'Payment information processed securely through encrypted payment gateways',
                'Communication records for quality assurance and service improvement purposes'
            ]
        },
        {
            icon: Eye,
            title: 'How We Use Your Information',
            content: [
                'Provide translation and interpretation services as requested',
                'Communicate with you about projects, quotes, and service updates',
                'Process payments and maintain accurate billing records',
                'Improve our services based on feedback and usage patterns',
                'Comply with legal obligations and industry regulations',
                'Send relevant service updates and promotional content (with your consent)'
            ]
        },
        {
            icon: UserCheck,
            title: 'Information Sharing',
            content: [
                'We never sell, rent, or trade your personal information to third parties',
                'Information may be shared with certified linguists only as necessary to complete your projects',
                'All linguists and staff are bound by strict confidentiality agreements',
                'We may share information when required by law or to protect our legal rights',
                'Service providers (payment processors, cloud storage) are bound by data protection agreements'
            ]
        },
        {
            icon: Lock,
            title: 'Data Security',
            content: [
                'ISO 9001:2015 certified security protocols and quality management systems',
                'Advanced encryption for all data transmission and storage',
                'Secure file transfer protocols for document handling',
                'Regular security audits and vulnerability assessments',
                'Restricted access controls and multi-factor authentication',
                'Secure data centers with 24/7 monitoring and backup systems'
            ]
        },
        {
            icon: Globe,
            title: 'International Transfers',
            content: [
                'Your information may be processed in countries where we or our service providers operate',
                'We ensure adequate protection through appropriate safeguards and legal mechanisms',
                'Data transfers comply with applicable international data protection laws',
                'We maintain the same level of protection regardless of where data is processed'
            ]
        },
        {
            icon: Shield,
            title: 'Your Rights',
            content: [
                'Access your personal information and request copies of data we hold',
                'Correct inaccurate or incomplete information',
                'Request deletion of your personal information (subject to legal requirements)',
                'Object to or restrict certain processing activities',
                'Data portability rights where technically feasible',
                'Withdraw consent for marketing communications at any time'
            ]
        }
    ];

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <Shield className="h-16 w-16 text-blue-600 mx-auto mb-6" />
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Your privacy and data security are our top priorities. This policy explains how we collect,
                        use, and protect your information when you use our language services.
                    </p>
                    <div className="mt-8 text-sm text-gray-500">
                        Last updated: January 2025
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="py-12 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-blue-50 p-8 rounded-xl mb-12">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Commitment to Privacy</h2>
                        <p className="text-gray-700 leading-relaxed">
                            LingoQiao ("we," "our," or "us") is committed to protecting your privacy and maintaining the
                            confidentiality of your personal information. As an ISO 9001:2015 certified language services
                            provider, we adhere to the highest standards of data protection and security. This Privacy Policy
                            describes how we collect, use, disclose, and safeguard your information when you visit our website
                            or use our translation and interpretation services.
                        </p>
                    </div>
                </div>
            </section>

            {/* Privacy Sections */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-12">
                        {sections.map((section, index) => (
                            <div key={index} className="bg-white p-8 rounded-xl shadow-sm">
                                <div className="flex items-center space-x-4 mb-6">
                                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                                        <section.icon className="h-6 w-6" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
                                </div>
                                <ul className="space-y-3">
                                    {section.content.map((item, itemIndex) => (
                                        <li key={itemIndex} className="flex items-start space-x-3">
                                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                                            <p className="text-gray-700 leading-relaxed">{item}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Data Retention */}
            <section className="py-16 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-gray-50 p-8 rounded-xl">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Data Retention</h2>
                        <div className="space-y-4 text-gray-700">
                            <p>
                                We retain your personal information only for as long as necessary to fulfill the purposes
                                outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.
                            </p>
                            <ul className="space-y-2 ml-6">
                                <li className="flex items-start space-x-2">
                                    <span className="text-blue-600">•</span>
                                    <span>Project files and communications: Retained for 3 years after project completion</span>
                                </li>
                                <li className="flex items-start space-x-2">
                                    <span className="text-blue-600">•</span>
                                    <span>Payment records: Retained for 7 years for tax and accounting purposes</span>
                                </li>
                                <li className="flex items-start space-x-2">
                                    <span className="text-blue-600">•</span>
                                    <span>Marketing preferences: Until you unsubscribe or request deletion</span>
                                </li>
                                <li className="flex items-start space-x-2">
                                    <span className="text-blue-600">•</span>
                                    <span>Website analytics: Anonymized data retained for statistical analysis</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Cookies */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white p-8 rounded-xl shadow-sm">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Cookies and Tracking Technologies</h2>
                        <div className="space-y-4 text-gray-700">
                            <p>
                                We use cookies and similar tracking technologies to improve your browsing experience,
                                analyze website traffic, and personalize content. You can control cookie preferences
                                through your browser settings.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-2">Essential Cookies</h3>
                                    <p className="text-sm">Required for website functionality and cannot be disabled.</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-2">Analytics Cookies</h3>
                                    <p className="text-sm">Help us understand how visitors interact with our website.</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-2">Marketing Cookies</h3>
                                    <p className="text-sm">Used to deliver relevant advertisements and track campaign effectiveness.</p>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-2">Preference Cookies</h3>
                                    <p className="text-sm">Remember your settings and preferences for future visits.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact */}
            <section className="py-16 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-blue-50 p-8 rounded-xl text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Questions About Privacy?</h2>
                        <p className="text-gray-700 mb-6">
                            If you have any questions about this Privacy Policy or our data practices,
                            please don't hesitate to contact us.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="mailto:privacy@lingoqiao.com"
                                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                            >
                                Email Privacy Team
                            </a>
                            <a
                                href="/contact"
                                className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors"
                            >
                                Contact Us
                            </a>
                        </div>
                        <div className="mt-6 text-sm text-gray-600">
                            <p>Privacy Officer: privacy@lingoqiao.com</p>
                            <p>LingoQiao Language Services, 123 Business Park, Delhi, India 110001</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Updates */}
            <section className="py-12 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Policy Updates</h2>
                        <p className="text-gray-600">
                            We may update this Privacy Policy from time to time to reflect changes in our practices
                            or applicable laws. We will notify you of any material changes by posting the updated
                            policy on our website and updating the "Last updated" date.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Privacy;