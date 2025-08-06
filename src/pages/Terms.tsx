
import { FileText, Scale, Shield, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

const Terms = () => {
    const sections = [
        {
            icon: FileText,
            title: 'Service Description',
            content: [
                'LingoQiao provides professional translation and interpretation services including document translation, on-site interpretation, remote interpretation, localization, and multilingual project management.',
                'All services are provided by certified linguists with relevant domain expertise and native or near-native language proficiency.',
                'We maintain ISO 9001:2015 certification standards for quality management and service delivery.',
                'Service availability may vary based on language pairs, subject matter complexity, and resource availability.'
            ]
        },
        {
            icon: Scale,
            title: 'Client Responsibilities',
            content: [
                'Provide accurate project requirements, source materials, and reference documents in a timely manner.',
                'Ensure all source materials are complete, legible, and properly formatted for optimal translation quality.',
                'Provide necessary context, glossaries, or style guides when available to maintain consistency.',
                'Review and approve project quotes, timelines, and deliverable specifications before work commences.',
                'Make timely payments according to agreed terms and conditions.',
                'Provide feedback promptly to facilitate revisions within the agreed scope of work.'
            ]
        },
        {
            icon: Shield,
            title: 'Quality Assurance',
            content: [
                'We guarantee professional quality translation and interpretation services meeting industry standards.',
                'All work undergoes multi-level quality checks including translation, review, and proofreading by certified linguists.',
                'Minor revisions within the original scope are included at no additional cost if requested within 7 days of delivery.',
                'Quality issues will be addressed promptly and corrected at no additional charge when they fall within our responsibility.',
                'We maintain comprehensive quality records for audit and improvement purposes.'
            ]
        },
        {
            icon: Clock,
            title: 'Delivery and Timelines',
            content: [
                'Project timelines are agreed upon during the quote process and confirmed before work begins.',
                'Express and urgent services are available at premium rates with guaranteed delivery times.',
                'Delivery schedules may be affected by factors beyond our control including source material quality, client delays, or force majeure events.',
                'We provide regular project updates and will communicate immediately if any delivery issues arise.',
                'Final deliveries are provided in the agreed format via secure channels.'
            ]
        },
        {
            icon: AlertTriangle,
            title: 'Limitations of Liability',
            content: [
                'Our liability is limited to the value of the specific project in question, not to exceed the total project fee.',
                'We are not liable for indirect, consequential, or punitive damages arising from service use.',
                'Clients are responsible for reviewing and approving all deliverables before final use.',
                'We do not guarantee specific outcomes or results from the use of translated materials.',
                'Force majeure events, technical failures, or third-party service interruptions may affect service delivery.',
                'Some specialized or technical content may require client subject matter expert review.'
            ]
        },
        {
            icon: CheckCircle,
            title: 'Payment Terms',
            content: [
                'Payment terms are specified in individual project quotes and must be agreed upon before work begins.',
                'Standard payment terms are net 30 days from invoice date unless otherwise specified.',
                'Express and urgent projects may require partial or full payment in advance.',
                'Late payment charges may apply to overdue accounts as specified in project agreements.',
                'All prices are quoted in the agreed currency and are subject to applicable taxes.',
                'Refunds are considered on a case-by-case basis and subject to project completion status.'
            ]
        }
    ];

    const additionalTerms = [
        {
            title: 'Intellectual Property',
            content: 'Clients retain all rights to their original content. Translated content belongs to the client upon full payment. We retain the right to use anonymized project data for quality improvement and training purposes.'
        },
        {
            title: 'Confidentiality',
            content: 'We maintain strict confidentiality for all client materials and information. All staff and linguists are bound by comprehensive non-disclosure agreements. Secure handling procedures are followed throughout the project lifecycle.'
        },
        {
            title: 'Termination',
            content: 'Either party may terminate services with written notice. Completed work will be delivered and invoiced according to agreed rates. Ongoing projects may be completed or terminated based on mutual agreement.'
        },
        {
            title: 'Dispute Resolution',
            content: 'Disputes will be resolved through good faith negotiation. If resolution cannot be reached, disputes will be subject to binding arbitration under applicable local laws. The jurisdiction for legal matters is Delhi, India.'
        }
    ];

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <Scale className="h-16 w-16 text-blue-600 mx-auto mb-6" />
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">Terms of Service</h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        These terms govern your use of LingoQiao's professional translation and interpretation services.
                        Please read them carefully before engaging our services.
                    </p>
                    <div className="mt-8 text-sm text-gray-500">
                        Last updated: January 2025
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="py-12 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-blue-50 p-8 rounded-xl">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Agreement to Terms</h2>
                        <p className="text-gray-700 leading-relaxed mb-4">
                            By accessing our website or using our services, you agree to be bound by these Terms of Service
                            and all applicable laws and regulations. If you do not agree with any of these terms, you are
                            prohibited from using our services.
                        </p>
                        <p className="text-gray-700 leading-relaxed">
                            These terms apply to all clients, website visitors, and users of LingoQiao's translation and
                            interpretation services. We reserve the right to modify these terms at any time, and such
                            modifications will be effective immediately upon posting.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Terms Sections */}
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

            {/* Additional Terms */}
            <section className="py-16 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Additional Terms</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {additionalTerms.map((term, index) => (
                            <div key={index} className="bg-gray-50 p-6 rounded-xl">
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">{term.title}</h3>
                                <p className="text-gray-700 leading-relaxed">{term.content}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Service Standards */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white p-8 rounded-xl shadow-sm">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Service Standards and Certifications</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="text-center p-4 bg-blue-50 rounded-lg">
                                <Shield className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                                <h3 className="font-semibold text-gray-900 mb-2">ISO 9001:2015</h3>
                                <p className="text-sm text-gray-600">Quality Management System Certification</p>
                            </div>
                            <div className="text-center p-4 bg-green-50 rounded-lg">
                                <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-3" />
                                <h3 className="font-semibold text-gray-900 mb-2">Certified Linguists</h3>
                                <p className="text-sm text-gray-600">Professional Translation Certification</p>
                            </div>
                            <div className="text-center p-4 bg-purple-50 rounded-lg">
                                <Clock className="h-8 w-8 text-purple-600 mx-auto mb-3" />
                                <h3 className="font-semibold text-gray-900 mb-2">24/7 Support</h3>
                                <p className="text-sm text-gray-600">Global Time Zone Coverage</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Force Majeure */}
            <section className="py-12 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-xl">
                        <div className="flex items-start space-x-3">
                            <AlertTriangle className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">Force Majeure</h3>
                                <p className="text-gray-700 text-sm leading-relaxed">
                                    We shall not be liable for any delay or failure to perform our obligations under these
                                    terms if such delay or failure results from circumstances beyond our reasonable control,
                                    including but not limited to acts of God, natural disasters, war, terrorism, pandemic,
                                    government actions, or technical failures of third-party services.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white p-8 rounded-xl shadow-sm text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Questions About These Terms?</h2>
                        <p className="text-gray-700 mb-6">
                            If you have any questions about these Terms of Service or need clarification on any provision,
                            please contact us before using our services.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="mailto:legal@lingoqiao.com"
                                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                            >
                                Email Legal Team
                            </a>
                            <a
                                href="/contact"
                                className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors"
                            >
                                Contact Us
                            </a>
                        </div>
                        <div className="mt-6 text-sm text-gray-600">
                            <p>Legal Department: legal@lingoqiao.com</p>
                            <p>LingoQiao Language Services Pvt. Ltd.</p>
                            <p>123 Business Park, Delhi, India 110001</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Governing Law */}
            <section className="py-12 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Governing Law</h2>
                        <p className="text-gray-600">
                            These Terms of Service are governed by and construed in accordance with the laws of India.
                            Any disputes arising from these terms or our services shall be subject to the exclusive
                            jurisdiction of the courts in Delhi, India.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Terms;