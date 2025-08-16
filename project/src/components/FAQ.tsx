import React, { useState } from 'react';
import { ChevronDown, Search, MessageCircle, Phone } from 'lucide-react';

const faqs = [
  {
    id: 1,
    question: 'What is the duration of the digital marketing course?',
    answer: 'Our digital marketing courses run for 6-8 weeks, including live sessions, hands-on projects, and assessments. The Fundamentals course is 6 weeks, while the Advanced AI course is 8 weeks.',
  },
  {
    id: 2,
    question: 'Do I need any prior experience in marketing?',
    answer: 'No prior experience is required. Our courses are beginner-friendly and designed for freshers as well as working professionals looking to upskill or switch careers.',
  },
  {
    id: 3,
    question: 'What certifications will I receive?',
    answer: 'You will receive a globally recognized Skills.do certification along with additional partner certifications from Google, Facebook, and HubSpot upon successful completion.',
  },
  {
    id: 4,
    question: 'Are the classes live or recorded?',
    answer: 'We provide live interactive classes with industry experts. All sessions are recorded and made available for revision. You can also interact with instructors during live Q&A sessions.',
  },
  {
    id: 5,
    question: 'What is your placement assistance program?',
    answer: 'We provide comprehensive placement assistance including resume workshops, mock interviews, portfolio building, and direct connections with 50+ hiring partners including top companies.',
  },
  {
    id: 6,
    question: 'Can I attend classes if I am working full-time?',
    answer: 'Absolutely! We offer flexible schedules including weekend batches and weekday evening sessions specifically designed for working professionals.',
  },
  {
    id: 7,
    question: 'What tools and software will I learn?',
    answer: 'You will learn industry-standard tools including Google Analytics, Google Ads, Facebook Ads Manager, HubSpot, SEMrush, Canva, and various AI-powered marketing automation tools.',
  },
  {
    id: 8,
    question: 'Is there any refund policy?',
    answer: 'Yes, we offer a 7-day money-back guarantee if you are not satisfied with the course content. Terms and conditions apply.',
  },
];

const FAQ: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openItems, setOpenItems] = useState<number[]>([]);

  const filteredFAQs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleItem = (id: number) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Get answers to the most common questions about our digital marketing courses.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-12">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search questions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none text-lg"
        />
      </div>

      {/* FAQ Items */}
      <div className="space-y-4 mb-12">
        {filteredFAQs.map((faq) => (
          <div
            key={faq.id}
            className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
          >
            <button
              onClick={() => toggleItem(faq.id)}
              className="w-full px-6 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
            >
              <h3 className="text-lg font-medium text-gray-900 pr-4">{faq.question}</h3>
              <ChevronDown
                className={`text-gray-500 transform transition-transform ${
                  openItems.includes(faq.id) ? 'rotate-180' : ''
                }`}
                size={20}
              />
            </button>
            {openItems.includes(faq.id) && (
              <div className="px-6 pb-6">
                <div className="border-t border-gray-100 pt-4">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredFAQs.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No questions found matching your search.</p>
        </div>
      )}

      {/* Still Have Questions CTA */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-8 text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Still Have Questions?</h3>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Our course advisors are here to help you choose the right program for your career goals.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-purple-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center justify-center">
            <MessageCircle className="mr-2" size={20} />
            Talk to Course Advisor
          </button>
          <button className="bg-white text-purple-600 border-2 border-purple-600 px-8 py-3 rounded-lg font-medium hover:bg-purple-600 hover:text-white transition-colors flex items-center justify-center">
            <Phone className="mr-2" size={20} />
            Schedule a Call
          </button>
        </div>
      </div>
    </div>
  );
};

export default FAQ;