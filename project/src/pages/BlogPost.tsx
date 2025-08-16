import React from 'react';
import { ArrowLeft, Calendar, User, Clock, Share2, Bookmark, ArrowRight } from 'lucide-react';

interface BlogPostProps {
  slug: string;
  navigate: (path: string) => void;
}

const BlogPost: React.FC<BlogPostProps> = ({ slug, navigate }) => {
  const blogPostData = {
    'ai-marketing-trends-2025': {
      title: 'Top 10 AI Marketing Trends to Watch in 2025',
      author: 'Dr. Priya Sharma',
      date: 'January 15, 2025',
      readTime: '8 min read',
      category: 'AI Marketing',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
      content: `
        <p>Artificial Intelligence is revolutionizing the marketing landscape at an unprecedented pace. As we step into 2025, marketers who embrace AI-powered strategies will gain a significant competitive advantage. Here are the top 10 AI marketing trends that will shape the industry this year.</p>

        <h2>1. Predictive Customer Analytics</h2>
        <p>AI-powered predictive analytics will become more sophisticated, allowing marketers to forecast customer behavior with remarkable accuracy. This technology analyzes historical data, customer interactions, and external factors to predict future purchasing decisions, optimal pricing strategies, and customer lifetime value.</p>

        <h2>2. Hyper-Personalization at Scale</h2>
        <p>Gone are the days of one-size-fits-all marketing. AI enables hyper-personalization by analyzing vast amounts of customer data to deliver individualized experiences. From personalized product recommendations to dynamic website content, AI will make every customer interaction feel uniquely tailored.</p>

        <h2>3. Conversational AI and Advanced Chatbots</h2>
        <p>Chatbots powered by advanced natural language processing will become indistinguishable from human customer service representatives. These AI assistants will handle complex queries, provide personalized recommendations, and even complete transactions seamlessly.</p>

        <h2>4. Voice Search Optimization</h2>
        <p>With the rising popularity of voice assistants, optimizing for voice search becomes crucial. AI will help marketers understand and optimize for natural language queries, long-tail keywords, and conversational search patterns.</p>

        <h2>5. Dynamic Content Generation</h2>
        <p>AI tools like GPT-4 and beyond will revolutionize content creation. From blog posts and social media content to email campaigns and ad copy, AI will generate high-quality, relevant content at scale while maintaining brand voice and style.</p>

        <h2>6. Programmatic Advertising Evolution</h2>
        <p>AI-driven programmatic advertising will become more sophisticated, with real-time bidding algorithms that consider hundreds of data points to optimize ad placement, timing, and creative selection for maximum ROI.</p>

        <h2>7. Sentiment Analysis and Social Listening</h2>
        <p>Advanced sentiment analysis will help brands monitor and understand customer emotions across all digital touchpoints. AI will analyze social media mentions, reviews, and customer feedback to provide actionable insights for brand management.</p>

        <h2>8. Marketing Attribution Modeling</h2>
        <p>AI will solve the complex challenge of multi-channel attribution, providing accurate insights into which marketing touchpoints contribute most to conversions. This will help marketers allocate budgets more effectively across channels.</p>

        <h2>9. Visual and Image Recognition</h2>
        <p>AI-powered visual recognition will enable new forms of marketing, from identifying products in user-generated content to creating personalized visual experiences based on image preferences and visual behavior patterns.</p>

        <h2>10. Automated A/B Testing and Optimization</h2>
        <p>AI will continuously run and optimize A/B tests across multiple variables simultaneously, identifying winning combinations faster and more accurately than traditional testing methods.</p>

        <h2>Conclusion</h2>
        <p>The future of marketing is undeniably AI-driven. Marketers who start implementing these trends now will be best positioned to succeed in 2025 and beyond. The key is to start small, experiment with different AI tools, and gradually integrate these technologies into your marketing strategy.</p>

        <p>At Skills.do, we're committed to keeping our students ahead of these trends. Our Advanced Digital Marketing + AI course covers all these emerging technologies and more, ensuring you're prepared for the future of marketing.</p>
      `
    }
  };

  const relatedPosts = [
    {
      id: 'seo-guide-beginners',
      title: 'Complete SEO Guide for Beginners in 2025',
      category: 'SEO',
      readTime: '12 min read',
      image: 'https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg'
    },
    {
      id: 'social-media-strategy',
      title: 'Building a Winning Social Media Strategy',
      category: 'Social Media',
      readTime: '10 min read',
      image: 'https://images.pexels.com/photos/267389/pexels-photo-267389.jpeg'
    }
  ];

  const post = blogPostData[slug as keyof typeof blogPostData];

  if (!post) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Blog Post Not Found</h1>
          <button
            onClick={() => navigate('blog')}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg"
          >
            Back to Blog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16">
      {/* Breadcrumbs */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm">
            <button
              onClick={() => navigate('home')}
              className="text-purple-600 hover:text-purple-700"
            >
              Home
            </button>
            <span className="text-gray-400">/</span>
            <button
              onClick={() => navigate('blog')}
              className="text-purple-600 hover:text-purple-700"
            >
              Blog
            </button>
            <span className="text-gray-400">/</span>
            <span className="text-gray-700 font-medium truncate">{post.title}</span>
          </div>
          <button
            onClick={() => navigate('blog')}
            className="mt-2 flex items-center text-purple-600 hover:text-purple-700 font-medium"
          >
            <ArrowLeft className="mr-2" size={16} />
            Back to Blog
          </button>
        </div>
      </div>

      {/* Article Header */}
      <article className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium mb-4">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8">
              <div className="flex items-center">
                <User size={20} className="mr-2" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center">
                <Calendar size={20} className="mr-2" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center">
                <Clock size={20} className="mr-2" />
                <span>{post.readTime}</span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-b border-gray-200 py-4 mb-8">
              <div className="flex items-center space-x-4">
                <button className="flex items-center text-gray-600 hover:text-purple-600 transition-colors">
                  <Share2 size={20} className="mr-1" />
                  Share
                </button>
                <button className="flex items-center text-gray-600 hover:text-purple-600 transition-colors">
                  <Bookmark size={20} className="mr-1" />
                  Save
                </button>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-96 object-cover rounded-2xl"
            />
          </div>

          {/* Article Content */}
          <div 
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
            style={{
              lineHeight: '1.8',
            }}
          />

          {/* Author Bio */}
          <div className="bg-gray-50 rounded-2xl p-8 mt-12">
            <div className="flex items-start space-x-6">
              <img
                src="https://images.pexels.com/photos/3807755/pexels-photo-3807755.jpeg"
                alt={post.author}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{post.author}</h3>
                <p className="text-gray-600 mb-4">
                  Digital Marketing Expert and Lead Instructor at Skills.do with over 10 years of experience in AI-powered marketing strategies. 
                  Passionate about helping professionals stay ahead of industry trends.
                </p>
                <div className="flex space-x-4">
                  <button className="text-purple-600 hover:text-purple-700 font-medium">
                    View Profile
                  </button>
                  <button className="text-purple-600 hover:text-purple-700 font-medium">
                    More Articles
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Related Posts */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedPosts.map(relatedPost => (
                <article
                  key={relatedPost.id}
                  className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => navigate(`blog/${relatedPost.id}`)}
                >
                  <img
                    src={relatedPost.image}
                    alt={relatedPost.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <span className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium mb-3">
                      {relatedPost.category}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 hover:text-purple-600 transition-colors">
                      {relatedPost.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">{relatedPost.readTime}</span>
                      <button className="text-purple-600 hover:text-purple-700 font-medium flex items-center">
                        Read More
                        <ArrowRight size={14} className="ml-1" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-center text-white mt-16">
            <h2 className="text-2xl font-bold mb-4">Ready to Master AI Marketing?</h2>
            <p className="text-xl mb-6 opacity-90">
              Join our Advanced Digital Marketing + AI course and stay ahead of these trends
            </p>
            <button
              onClick={() => navigate('courses/advanced-digital-marketing-ai')}
              className="bg-white text-purple-600 px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              Explore Our AI Marketing Course
            </button>
          </div>
        </div>
      </article>
    </div>
  );
};

export default BlogPost;