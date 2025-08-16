import React, { useState } from 'react';
import { ArrowLeft, Check, Clock, Users, Award, Download, Play, Calendar } from 'lucide-react';

interface CourseDetailProps {
  courseId: string;
  navigate: (path: string) => void;
}

const CourseDetail: React.FC<CourseDetailProps> = ({ courseId, navigate }) => {
  const [activeModule, setActiveModule] = useState(0);
  const [showStickyEnroll, setShowStickyEnroll] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setShowStickyEnroll(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const courseData = {
    fundamentals: {
      title: 'Digital Marketing Fundamentals',
      subtitle: 'Master the Core of Digital Marketing',
      duration: '6 Weeks',
      price: '₹18,000',
      students: '250+',
      rating: '4.9',
      level: 'Beginner',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg',
      description: 'A comprehensive 6-week program designed to give you a solid foundation in digital marketing. Perfect for beginners and professionals looking to transition into digital marketing.',
      objectives: [
        'Understand the digital marketing ecosystem',
        'Master SEO and SEM techniques',
        'Create effective social media campaigns',
        'Build and execute email marketing strategies',
        'Analyze and optimize marketing performance'
      ],
      modules: [
        {
          title: 'Digital Marketing Foundations',
          duration: 'Week 1',
          topics: [
            'Introduction to Digital Marketing',
            'Digital Marketing vs Traditional Marketing',
            'Customer Journey Mapping',
            'Digital Marketing Funnel',
            'Setting Up Analytics'
          ]
        },
        {
          title: 'Search Engine Optimization (SEO)',
          duration: 'Week 2',
          topics: [
            'On-Page SEO Fundamentals',
            'Technical SEO Basics',
            'Keyword Research & Analysis',
            'Content Optimization',
            'Local SEO Strategies'
          ]
        },
        {
          title: 'Search Engine Marketing (SEM)',
          duration: 'Week 3',
          topics: [
            'Google Ads Campaign Setup',
            'Keyword Bidding Strategies',
            'Ad Copy Creation & Testing',
            'Landing Page Optimization',
            'Campaign Performance Analysis'
          ]
        },
        {
          title: 'Social Media Marketing',
          duration: 'Week 4',
          topics: [
            'Platform-Specific Strategies',
            'Content Creation & Curation',
            'Community Management',
            'Social Media Advertising',
            'Influencer Marketing'
          ]
        },
        {
          title: 'Email Marketing & Automation',
          duration: 'Week 5',
          topics: [
            'Email List Building',
            'Campaign Design & Content',
            'Marketing Automation Workflows',
            'A/B Testing Strategies',
            'Email Analytics & Optimization'
          ]
        },
        {
          title: 'Analytics & Final Project',
          duration: 'Week 6',
          topics: [
            'Google Analytics Deep Dive',
            'Conversion Tracking Setup',
            'Performance Reporting',
            'ROI Analysis & Optimization',
            'Capstone Project Presentation'
          ]
        }
      ]
    },
    advanced: {
      title: 'Advanced Digital Marketing + AI',
      subtitle: 'Master AI-Powered Marketing of the Future',
      duration: '8 Weeks',
      price: '₹24,000',
      students: '180+',
      rating: '4.9',
      level: 'Advanced',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
      description: 'An advanced 8-week program that combines cutting-edge AI tools with advanced digital marketing strategies. Perfect for professionals looking to stay ahead in the rapidly evolving marketing landscape.',
      objectives: [
        'Master AI-powered marketing tools and platforms',
        'Implement advanced automation strategies',
        'Optimize campaigns using machine learning',
        'Create personalized customer experiences',
        'Lead data-driven marketing transformations'
      ],
      modules: [
        {
          title: 'AI in Digital Marketing',
          duration: 'Week 1',
          topics: [
            'AI Marketing Landscape Overview',
            'Machine Learning for Marketers',
            'AI-Powered Customer Segmentation',
            'Predictive Analytics in Marketing',
            'AI Ethics in Marketing'
          ]
        },
        {
          title: 'Advanced Automation',
          duration: 'Week 2',
          topics: [
            'Marketing Automation Platforms',
            'Advanced Workflow Design',
            'Dynamic Content Personalization',
            'Behavioral Trigger Campaigns',
            'Multi-Channel Automation'
          ]
        },
        {
          title: 'AI-Powered Content & Creative',
          duration: 'Week 3',
          topics: [
            'AI Content Generation Tools',
            'Dynamic Creative Optimization',
            'Automated A/B Testing',
            'Voice & Visual Search Optimization',
            'Content Performance Prediction'
          ]
        },
        {
          title: 'Programmatic Advertising',
          duration: 'Week 4',
          topics: [
            'Programmatic Buying Fundamentals',
            'Real-Time Bidding (RTB)',
            'Audience Data Management',
            'Cross-Platform Campaign Management',
            'Attribution Modeling'
          ]
        },
        {
          title: 'Advanced Analytics & Attribution',
          duration: 'Week 5',
          topics: [
            'Multi-Touch Attribution Models',
            'Customer Lifetime Value Prediction',
            'Advanced Conversion Tracking',
            'Data Visualization & Reporting',
            'Performance Forecasting'
          ]
        },
        {
          title: 'Growth Hacking & Optimization',
          duration: 'Week 6',
          topics: [
            'Growth Hacking Methodologies',
            'Conversion Rate Optimization',
            'User Experience Optimization',
            'Viral Marketing Strategies',
            'Product-Led Growth'
          ]
        },
        {
          title: 'AI Tools & Platforms',
          duration: 'Week 7',
          topics: [
            'ChatGPT for Marketing',
            'AI Design Tools (Midjourney, DALL-E)',
            'Marketing Analytics AI',
            'Social Media AI Tools',
            'Custom AI Implementation'
          ]
        },
        {
          title: 'Capstone Project & Certification',
          duration: 'Week 8',
          topics: [
            'Advanced Campaign Strategy',
            'AI-Powered Marketing Plan',
            'Performance Optimization',
            'Industry Case Studies',
            'Final Project Presentation'
          ]
        }
      ]
    }
  };

  const course = courseData[courseId as keyof typeof courseData];

  if (!course) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Course Not Found</h1>
          <button
            onClick={() => navigate('courses')}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg"
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16">
      {/* Sticky Mobile CTA */}
      {showStickyEnroll && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40">
          <button
            onClick={() => navigate('admission')}
            className="w-full bg-purple-600 text-white py-3 rounded-lg font-medium"
          >
            Enroll Now - {course.price} + GST
          </button>
        </div>
      )}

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
            <button
              onClick={() => navigate('courses')}
              className="text-purple-600 hover:text-purple-700"
            >
              Courses
            </button>
            <span className="text-gray-400">/</span>
            <span className="text-gray-700 font-medium">{course.title}</span>
          </div>
          <button
            onClick={() => navigate('courses')}
            className="mt-2 flex items-center text-purple-600 hover:text-purple-700 font-medium"
          >
            <ArrowLeft className="mr-2" size={16} />
            Back to Courses
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium mb-4">
                {course.level} Level
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {course.title}
              </h1>
              <p className="text-xl text-gray-600 mb-6">{course.subtitle}</p>
              <p className="text-lg text-gray-700 mb-8">{course.description}</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="text-center">
                  <Clock className="mx-auto text-purple-600 mb-2" size={24} />
                  <div className="font-semibold text-gray-900">{course.duration}</div>
                  <div className="text-sm text-gray-600">Duration</div>
                </div>
                <div className="text-center">
                  <Users className="mx-auto text-purple-600 mb-2" size={24} />
                  <div className="font-semibold text-gray-900">{course.students}</div>
                  <div className="text-sm text-gray-600">Students</div>
                </div>
                <div className="text-center">
                  <Award className="mx-auto text-purple-600 mb-2" size={24} />
                  <div className="font-semibold text-gray-900">{course.rating}</div>
                  <div className="text-sm text-gray-600">Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600 mb-1">{course.price}</div>
                  <div className="text-sm text-gray-600">+ GST</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate('admission')}
                  className="bg-purple-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-purple-700 transition-colors"
                >
                  Enroll Now
                </button>
                <button className="border-2 border-purple-600 text-purple-600 px-8 py-4 rounded-lg font-medium hover:bg-purple-600 hover:text-white transition-colors flex items-center justify-center">
                  <Download className="mr-2" size={20} />
                  Download Syllabus
                </button>
              </div>
            </div>

            <div>
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Learning Objectives */}
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">What You'll Learn</h2>
                <div className="grid grid-cols-1 gap-4">
                  {course.objectives.map((objective, index) => (
                    <div key={index} className="flex items-start">
                      <Check className="text-green-500 mr-3 mt-1 flex-shrink-0" size={20} />
                      <span className="text-gray-700 text-lg">{objective}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Course Modules */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Course Curriculum</h2>
                <div className="space-y-4">
                  {course.modules.map((module, index) => (
                    <div
                      key={index}
                      className={`border border-gray-200 rounded-lg overflow-hidden ${
                        activeModule === index ? 'border-purple-300 bg-purple-50' : ''
                      }`}
                    >
                      <button
                        onClick={() => setActiveModule(activeModule === index ? -1 : index)}
                        className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                      >
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            {module.title}
                          </h3>
                          <p className="text-purple-600 font-medium">{module.duration}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Play className="text-gray-400" size={20} />
                          <div className={`transform transition-transform ${activeModule === index ? 'rotate-90' : ''}`}>
                            <ArrowLeft className="text-gray-400" size={20} />
                          </div>
                        </div>
                      </button>
                      {activeModule === index && (
                        <div className="px-6 pb-6">
                          <div className="border-t border-gray-200 pt-4">
                            <ul className="space-y-2">
                              {module.topics.map((topic, topicIndex) => (
                                <li key={topicIndex} className="flex items-center">
                                  <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                                  <span className="text-gray-700">{topic}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white border border-gray-200 rounded-2xl p-8 sticky top-24">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-purple-600 mb-2">{course.price}</div>
                  <div className="text-gray-600">+ GST</div>
                </div>

                <div className="space-y-6 mb-8">
                  <div className="flex items-center">
                    <Calendar className="text-purple-600 mr-3" size={20} />
                    <div>
                      <div className="font-medium text-gray-900">Next Batch Starts</div>
                      <div className="text-sm text-gray-600">March 15, 2025</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Clock className="text-purple-600 mr-3" size={20} />
                    <div>
                      <div className="font-medium text-gray-900">Duration</div>
                      <div className="text-sm text-gray-600">{course.duration} • Live Classes</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Users className="text-purple-600 mr-3" size={20} />
                    <div>
                      <div className="font-medium text-gray-900">Batch Size</div>
                      <div className="text-sm text-gray-600">Limited to 25 students</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <button
                    onClick={() => navigate('admission')}
                    className="w-full bg-purple-600 text-white py-4 rounded-lg font-medium hover:bg-purple-700 transition-colors"
                  >
                    Enroll Now
                  </button>
                  <button className="w-full border-2 border-purple-600 text-purple-600 py-4 rounded-lg font-medium hover:bg-purple-600 hover:text-white transition-colors flex items-center justify-center">
                    <Download className="mr-2" size={20} />
                    Download Syllabus
                  </button>
                </div>

                <div className="mt-8 p-4 bg-green-50 rounded-lg">
                  <div className="text-sm font-medium text-green-800 mb-2">
                    ✅ What's Included:
                  </div>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• Live interactive sessions</li>
                    <li>• Recorded sessions for revision</li>
                    <li>• 1-on-1 mentorship</li>
                    <li>• Industry certification</li>
                    <li>• Placement assistance</li>
                    <li>• Lifetime access to materials</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetail;