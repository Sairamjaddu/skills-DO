import React from 'react';
import { ArrowRight, Check, Clock, Users, Award } from 'lucide-react';

interface CoursesProps {
  navigate: (path: string) => void;
}

const Courses: React.FC<CoursesProps> = ({ navigate }) => {
  const courses = [
    {
      id: 'fundamentals',
      title: 'Digital Marketing Fundamentals',
      duration: '6 Weeks',
      price: '₹18,000',
      level: 'Beginner',
      students: '250+ Enrolled',
      rating: '4.9',
      path: 'courses/digital-marketing-fundamentals',
      highlights: [
        'Search Engine Optimization (SEO)',
        'Search Engine Marketing (SEM)',
        'Social Media Marketing',
        'Email Marketing & Automation',
        'Content Marketing Strategy',
        'Google Analytics & Reporting'
      ],
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg'
    },
    {
      id: 'advanced',
      title: 'Advanced Digital Marketing + AI',
      duration: '8 Weeks',
      price: '₹24,000',
      level: 'Advanced',
      students: '180+ Enrolled',
      rating: '4.9',
      path: 'courses/advanced-digital-marketing-ai',
      highlights: [
        'AI-Powered Marketing Tools',
        'Marketing Automation & CRM',
        'Advanced Analytics & Attribution',
        'Programmatic Advertising',
        'Conversion Rate Optimization',
        'Growth Hacking Strategies'
      ],
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg'
    }
  ];

  const features = [
    { icon: Users, text: '500+ Students Trained' },
    { icon: Award, text: 'Industry Certifications' },
    { icon: Clock, text: 'Flexible Schedules' },
  ];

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
            <span className="text-gray-700 font-medium">Courses</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Digital Marketing Courses
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Choose from our comprehensive digital marketing courses designed to transform your career
          </p>
          
          {/* Features */}
          <div className="flex flex-wrap justify-center gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="flex items-center">
                  <Icon className="text-purple-600 mr-2" size={20} />
                  <span className="text-gray-700">{feature.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Course Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {courses.map((course) => (
              <div key={course.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {course.level}
                    </span>
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">{course.title}</h3>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-purple-600">{course.price}</div>
                      <div className="text-sm text-gray-600">+ GST</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6 mb-6 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Clock className="mr-1" size={16} />
                      {course.duration}
                    </div>
                    <div className="flex items-center">
                      <Users className="mr-1" size={16} />
                      {course.students}
                    </div>
                    <div className="flex items-center">
                      <Award className="mr-1" size={16} />
                      {course.rating} Rating
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="font-semibold text-gray-900 mb-4">What You'll Learn:</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {course.highlights.slice(0, 4).map((highlight, idx) => (
                        <div key={idx} className="flex items-center">
                          <Check className="text-green-500 mr-3 flex-shrink-0" size={16} />
                          <span className="text-gray-700 text-sm">{highlight}</span>
                        </div>
                      ))}
                    </div>
                    {course.highlights.length > 4 && (
                      <button
                        onClick={() => navigate(course.path)}
                        className="text-purple-600 hover:text-purple-700 text-sm mt-2 font-medium"
                      >
                        +{course.highlights.length - 4} more topics
                      </button>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={() => navigate(course.path)}
                      className="flex-1 bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center justify-center"
                    >
                      View Details
                      <ArrowRight className="ml-2" size={18} />
                    </button>
                    <button
                      onClick={() => navigate('admission')}
                      className="flex-1 border-2 border-purple-600 text-purple-600 px-6 py-3 rounded-lg font-medium hover:bg-purple-600 hover:text-white transition-colors"
                    >
                      Enroll Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-20 text-center">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-12 text-white">
              <h2 className="text-3xl font-bold mb-4">Not Sure Which Course to Choose?</h2>
              <p className="text-xl mb-8 opacity-90">
                Book a free consultation with our course advisors to find the perfect program for your career goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => navigate('contact')}
                  className="bg-white text-purple-600 px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                >
                  Book Free Consultation
                </button>
                <button
                  onClick={() => navigate('contact')}
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-medium hover:bg-white hover:text-purple-600 transition-colors"
                >
                  Download Course Brochure
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courses;