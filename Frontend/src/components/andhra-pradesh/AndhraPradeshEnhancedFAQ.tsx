import React, { useState } from 'react';
import { AnimatedSection } from '../common/AnimatedSection';

const ChevronDownIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

const faqs = [
  {
    question: "What is RTI?",
    answer: "RTI (Right to Information) is your right under the RTI Act 2005 to request information from Andhra Pradesh government departments. Any Indian citizen can file an RTI application.",
  },
  {
    question: "How long does it take to get a response?",
    answer: "The government department must reply within 30 days. For urgent matters related to life and liberty, the response must be given within 48 hours.",
  },
  {
    question: "Do I need to visit a government office?",
    answer: "No. You can file RTI completely online through FileMyRTI. We handle everything for you without any visits to government offices.",
  },
  {
    question: "What is the fee for filing RTI?",
    answer: "The RTI application fee in Andhra Pradesh is ₹10. BPL cardholders are exempted from paying this fee.",
  },
  {
    question: "Which Andhra Pradesh departments can I file RTI for?",
    answer: "You can file RTI for all Andhra Pradesh government departments including Revenue, Police, Education, Health, Transport, Finance, and many more.",
  },
  {
    question: "What documents do I need?",
    answer: "You only need to clearly describe the information you want. No identity proof is required, but Aadhaar or voter ID helps for communication.",
  },
];

export const AndhraPradeshEnhancedFAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-20" style={{ backgroundColor: '#E0EDF5' }}>
      <div className="container-responsive max-w-7xl mx-auto px-4">
        <AnimatedSection animation="fadeIn" delay={200}>
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-gray-900 tracking-wide mb-6">
              Got Questions? We Have Answers
            </h2>
            <p className="text-base md:text-lg font-normal text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Everything you need to know about RTI filing in Andhra Pradesh
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="fadeIn" delay={400}>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <AnimatedSection key={index} animation="slideUp" delay={500 + index * 50}>
                  <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className="font-medium text-gray-900 pr-4">{faq.question}</span>
                  <ChevronDownIcon
                    className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform ${
                      openIndex === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div id={`faq-answer-${index}`} className="px-6 pb-5 animate-fadeIn" role="region">
                    <p className="text-gray-600 font-normal leading-relaxed">{faq.answer}</p>
                  </div>
                )}
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

