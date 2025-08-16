import React from 'react';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';

interface BlogProps {
  navigate: (path: string) => void;
}

const Blog: React.FC<BlogProps> = ({ navigate }) => {
  const blogPosts = [
    {
      id: 'ai-marketing-trends-2025',
      title: 'Top 10 AI Marketing Trends to Watch in 2025',
      excerpt: 'Discover the latest AI-powered marketing trends that will shape the digital landscape in 2025. From predictive analytics to personalized customer experiences.',
      author: 'Dr. Priya Sharma',
      date: 'January 15, 2025',
      readTime: '8 min read',
      category: 'AI Marketing',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
      featured: true
    },
    {
      id: 'seo-guide-beginners',
      title: 'Complete SEO Guide for Beginners in 2025',
      excerpt: 'Master the fundamentals of Search Engine Optimization with this comprehensive guide. Learn on-page, off-page, and technical SEO strategies.',
      author: 'Rajesh Kumar',
      date: 'January 12, 2025',
      readTime: '12 min read',
      category: 'SEO',
      image: 'https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg',
      featured: false
    },
    {
      id: 'social-media-strategy',
      title: 'Building a Winning Social Media Strategy',
      excerpt: 'Create engaging social media campaigns that drive results. Learn platform-specific strategies for Instagram, LinkedIn, Twitter, and more.',
      author: 'Sneha Patel',
      date: 'January 10, 2025',
      readTime: '10 min read',
      category: 'Social Media',
      image: 'https://images.pexels.com/photos/267389/pexels-photo-267389.jpeg',
      featured: false
    },
    {
      id: 'email-marketing-automation',
      title: 'Email Marketing Automation: Best Practices',
      excerpt: 'Automate your email marketing campaigns for better engagement and conversions. Learn about drip campaigns, segmentation, and personalization.',
      author: 'Amit Singh',
      date: 'January 8, 2025',
      readTime: '7 min read',
      category: 'Email Marketing',
      image: 'https://images.pexels.com/photos/1591062/pexels-photo-1591062.jpeg',
      featured: false
    },
    {
      id: 'content-marketing-roi',
      title: 'Measuring Content Marketing ROI Effectively',
      excerpt: 'Learn how to track and measure the success of your content marketing efforts. Discover key metrics and tools for better ROI analysis.',
      author: 'Dr. Priya Sharma',
      date: 'January 5, 2025',
      readTime: '9 min read',
      category: 'Content Marketing',
      image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg',
      featured: false
    },
    {
      id: 'ppc-advertising-guide',
      title: 'PPC Advertising: From Setup to Optimization',
      excerpt: 'Master pay-per-click advertising with this comprehensive guide. Learn Google Ads, Facebook Ads, and optimization strategies.',
      author: 'Rajesh Kumar',
      date: 'January 3, 2025',
      readTime: '11 min read',
      category: 'PPC',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg',
      featured: false
    }
  ];

  const categories = ['All', 'AI Marketing', 'SEO', 'Social Media', 'Email Marketing', 'Content Marketing', 'PPC'];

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
            <span className="text-gray-700 font-medium">Blog</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Digital Marketing Insights
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest trends, strategies, and insights in digital marketing
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {blogPosts.filter(post => post.featured).map(post => (
            <div
              key={post.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => navigate(`blog/${post.id}`)}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-80 lg:h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </span>
                  </div>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium mb-4 w-fit">
                    {post.category}
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 mb-6 text-lg">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <User size={16} className="mr-1" />
                        {post.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar size={16} className="mr-1" />
                        {post.date}
                      </div>
                      <div className="flex items-center">
                        <Clock size={16} className="mr-1" />
                        {post.readTime}
                      </div>
                    </div>
                    <button className="text-purple-600 hover:text-purple-700 font-medium flex items-center">
                      Read More
                      <ArrowRight size={16} className="ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map(category => (
              <button
                key={category}
                className="px-6 py-2 rounded-full border border-gray-200 text-gray-700 hover:border-purple-600 hover:text-purple-600 transition-colors"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.filter(post => !post.featured).map(post => (
              <article
                key={post.id}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => navigate(`blog/${post.id}`)}
              >
                <div className="relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-purple-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center">
                      <User size={14} className="mr-1" />
                      {post.author}
                    </div>
                    <div className="flex items-center">
                      <Clock size={14} className="mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-sm text-gray-500">{post.date}</span>
                    <button className="text-purple-600 hover:text-purple-700 font-medium flex items-center">
                      Read More
                      <ArrowRight size={14} className="ml-1" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="bg-purple-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-purple-700 transition-colors">
              Load More Articles
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Stay Updated with Digital Marketing Insights
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Get the latest articles, tips, and strategies delivered to your inbox weekly
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 rounded-lg border-0 outline-none text-gray-900"
            />
            <button className="bg-white text-purple-600 px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;