import React, { useState } from 'react';
import { Check, ArrowRight, CreditCard, Users, FileText, Calendar } from 'lucide-react';

interface AdmissionProps {
  navigate: (path: string) => void;
}

const Admission: React.FC<AdmissionProps> = ({ navigate }) => {
  const [selectedCourse, setSelectedCourse] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    experience: '',
    course: '',
    batch: '',
    motivation: ''
  });

  const steps = [
    {
      icon: Users,
      title: 'Choose Your Course',
      description: 'Select from our Digital Marketing Fundamentals or Advanced AI course',
      status: 'current'
    },
    {
      icon: FileText,
      title: 'Apply Online',
      description: 'Fill out our simple application form with your details',
      status: 'upcoming'
    },
    {
      icon: CreditCard,
      title: 'Pay Admission Fee',
      description: 'Secure your spot with our flexible payment options',
      status: 'upcoming'
    },
    {
      icon: Calendar,
      title: 'Start Learning',
      description: 'Get batch confirmation and begin your transformation journey',
      status: 'upcoming'
    }
  ];

  const courses = [
    {
      id: 'fundamentals',
      title: 'Digital Marketing Fundamentals',
      duration: '6 Weeks',
      price: '₹18,000',
      nextBatch: 'March 15, 2025',
      spots: '8 spots left'
    },
    {
      id: 'advanced',
      title: 'Advanced Digital Marketing + AI',
      duration: '8 Weeks', 
      price: '₹24,000',
      nextBatch: 'March 20, 2025',
      spots: '12 spots left'
    }
  ];

  const faqs = [
    {
      question: 'What are the admission requirements?',
      answer: 'No specific educational background required. Basic computer literacy and enthusiasm to learn digital marketing are the only prerequisites.'
    },
    {
      question: 'Can I change my course after enrollment?',
      answer: 'Yes, you can upgrade from Fundamentals to Advanced course within the first week. Course downgrades are also possible with partial refund.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit/debit cards, UPI, bank transfers, and EMI options. International students can pay via PayPal or wire transfer.'
    },
    {
      question: 'Is there a refund policy?',
      answer: 'Yes, we offer a 7-day money-back guarantee if you are not satisfied with the course content.'
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Application submitted successfully! Our team will contact you within 24 hours.');
  };

  return (
    <div className="pt-16">
      {/* Breadcrumbs */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm">
            <button
              onClick={() => navigate('home')}
              className="text-purple-600 hover:text-purple-700"
            >
              Home
            </button>
            <span className="text-gray-400">/</span>
            <span className="text-gray-700 font-medium">Admission</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Start Your Digital Marketing Journey
          </h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Join hundreds of successful students who have transformed their careers with Skills.do
          </p>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Simple Admission Process
            </h2>
            <p className="text-xl text-gray-600">
              Get started in just 4 easy steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="text-center relative">
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gray-200 z-0">
                      <div className="h-full bg-purple-600 w-0"></div>
                    </div>
                  )}
                  <div className="relative z-10">
                    <div className="bg-purple-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="text-purple-600" size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Course Selection */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Choose Your Course</h2>
              <div className="space-y-6">
                {courses.map((course) => (
                  <div
                    key={course.id}
                    className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
                      selectedCourse === course.id
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedCourse(course.id)}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{course.title}</h3>
                        <p className="text-purple-600 font-medium">{course.duration} • {course.price} + GST</p>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedCourse === course.id
                          ? 'border-purple-600 bg-purple-600'
                          : 'border-gray-300'
                      }`}>
                        {selectedCourse === course.id && (
                          <Check className="text-white" size={16} />
                        )}
                      </div>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Next Batch: {course.nextBatch}</span>
                      <span className="text-orange-600 font-medium">{course.spots}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Application Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Application Form</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Current Experience Level
                  </label>
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                  >
                    <option value="">Select your experience level</option>
                    <option value="fresher">Fresher (0-1 years)</option>
                    <option value="junior">Junior (1-3 years)</option>
                    <option value="mid">Mid-level (3-5 years)</option>
                    <option value="senior">Senior (5+ years)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Batch Timing
                  </label>
                  <select
                    name="batch"
                    value={formData.batch}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                  >
                    <option value="">Select batch timing</option>
                    <option value="weekend">Weekend (Sat-Sun 10AM-2PM)</option>
                    <option value="weekday-evening">Weekday Evening (Mon-Fri 7PM-9PM)</option>
                    <option value="weekday-morning">Weekday Morning (Mon-Fri 10AM-12PM)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Why do you want to learn digital marketing?
                  </label>
                  <textarea
                    name="motivation"
                    value={formData.motivation}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                    placeholder="Tell us about your goals and motivation..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-purple-600 text-white py-4 rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center justify-center"
                >
                  Submit Application
                  <ArrowRight className="ml-2" size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Admission FAQs</h2>
            <p className="text-xl text-gray-600">
              Common questions about our admission process
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-700">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">Still have questions?</p>
            <button
              onClick={() => navigate('contact')}
              className="bg-purple-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              Contact Admissions Team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admission;