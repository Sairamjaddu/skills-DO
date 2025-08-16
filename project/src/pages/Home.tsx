import React from 'react';
import { Check, Play, Users, TrendingUp, Award } from 'lucide-react';
import TestimonialCarousel from '../components/TestimonialCarousel';
import FAQ from '../components/FAQ';

interface HomeProps {
  navigate: (path: string) => void;
}

const Home: React.FC<HomeProps> = ({ navigate }) => {
  const stats = [
    { number: '500+', label: 'Students Trained', icon: Users },
    { number: '85%', label: 'Placement Rate', icon: TrendingUp },
    { number: '100%', label: 'Industry Certified', icon: Award },
  ];

  const valueProps = [
    'Live Interactive Classes',
    'Weekend & Weekday Batches',
    'Industry Certifications',
    'AI & Automation Training',
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Transform Your Career with{' '}
                <span className="text-purple-600">Live Digital Marketing</span> Training
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Master AI-Powered Marketing in 6–8 Weeks with Industry Experts
              </p>

              {/* Value Props */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {valueProps.map((prop, index) => (
                  <div key={index} className="flex items-center">
                    <Check className="text-green-500 mr-3" size={20} />
                    <span className="text-gray-700">{prop}</span>
                  </div>
                ))}
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-8 mb-8">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={index} className="text-center">
                      <Icon className="mx-auto text-purple-600 mb-2" size={24} />
                      <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                  );
                })}
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate('admission')}
                  className="bg-purple-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-purple-700 transition-colors"
                >
                  Start Your Journey
                </button>
                <button
                  onClick={() => navigate('contact')}
                  className="border-2 border-purple-600 text-purple-600 px-8 py-4 rounded-lg font-medium hover:bg-purple-600 hover:text-white transition-colors flex items-center justify-center"
                >
                  <Play className="mr-2" size={20} />
                  Book Free Demo Class
                </button>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="hidden lg:block">
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <img
                  src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg"
                  alt="Digital Marketing Training"
                  className="w-full h-96 object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Course Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Choose Your Learning Path
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive courses designed to transform you into a digital marketing expert
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Course 1 */}
            <div className="lg:col-span-1 bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Digital Marketing Fundamentals
              </h3>
              <div className="text-3xl font-bold text-purple-600 mb-4">
                ₹18,000 <span className="text-lg font-normal text-gray-600">+ GST</span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">6 Weeks Comprehensive Training</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">SEO & SEM Mastery</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">Social Media Marketing</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">Live Projects & Certification</span>
                </li>
              </ul>
              <button
                onClick={() => navigate('courses/digital-marketing-fundamentals')}
                className="w-full bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
              >
                View Details
              </button>
            </div>

            {/* Course 2 */}
            <div className="lg:col-span-1 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Advanced Digital Marketing + AI
              </h3>
              <div className="text-3xl font-bold text-purple-600 mb-4">
                ₹24,000 <span className="text-lg font-normal text-gray-600">+ GST</span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">8 Weeks Advanced Training</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">AI-Powered Marketing Tools</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">Marketing Automation</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={16} />
                  <span className="text-gray-700">Advanced Analytics & Strategy</span>
                </li>
              </ul>
              <button
                onClick={() => navigate('courses/advanced-digital-marketing-ai')}
                className="w-full bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
              >
                View Details
              </button>
            </div>

            {/* Stats & Schedule */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Why Choose Skills.do?</h3>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600">500+</div>
                    <div className="text-sm text-gray-600">Students Trained</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">85%</div>
                    <div className="text-sm text-gray-600">Placement Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">100%</div>
                    <div className="text-sm text-gray-600">Industry Certified</div>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Flexible Schedule</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <Check className="text-purple-600 mr-3" size={16} />
                    <span className="text-gray-700">Weekend Batches</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="text-purple-600 mr-3" size={16} />
                    <span className="text-gray-700">Weekday Evening</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="text-purple-600 mr-3" size={16} />
                    <span className="text-gray-700">One-on-One Sessions</span>
                  </li>
                </ul>
                <button
                  onClick={() => navigate('admission')}
                  className="w-full mt-4 bg-white text-purple-600 border-2 border-purple-600 py-3 rounded-lg font-medium hover:bg-purple-600 hover:text-white transition-colors"
                >
                  Get Started Today
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <TestimonialCarousel />
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <FAQ />
      </section>
    </div>
  );
};

export default Home;