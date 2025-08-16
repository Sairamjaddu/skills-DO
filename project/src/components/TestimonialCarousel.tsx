import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    title: 'Digital Marketing Manager',
    company: 'Tech Mahindra',
    image: 'https://images.pexels.com/photos/3807755/pexels-photo-3807755.jpeg',
    testimonial: 'Skills.do transformed my career completely. The AI-powered marketing techniques I learned helped me land my dream job. The instructors are industry experts who provide practical, hands-on training.',
    beforeSalary: '₹3,50,000',
    afterSalary: '₹8,50,000',
    rating: 5,
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    title: 'Senior Marketing Specialist',
    company: 'Flipkart',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
    testimonial: 'The comprehensive curriculum and live projects gave me the confidence to switch to digital marketing. Within 3 months of completing the course, I secured a position at Flipkart.',
    beforeSalary: '₹4,00,000',
    afterSalary: '₹7,50,000',
    rating: 5,
  },
  {
    id: 3,
    name: 'Sneha Patel',
    title: 'Performance Marketing Lead',
    company: 'Zomato',
    image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg',
    testimonial: 'The advanced AI marketing course was exactly what I needed to stay ahead in the industry. The placement assistance team helped me connect with top companies.',
    beforeSalary: '₹5,00,000',
    afterSalary: '₹12,00,000',
    rating: 5,
  },
  {
    id: 4,
    name: 'Amit Singh',
    title: 'Growth Marketing Manager',
    company: 'Paytm',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
    testimonial: 'Skills.do provided me with cutting-edge knowledge in marketing automation. The weekend batches were perfect for working professionals like me.',
    beforeSalary: '₹3,80,000',
    afterSalary: '₹9,20,000',
    rating: 5,
  },
];

const TestimonialCarousel: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Success Stories from Our Alumni
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Real transformations, real careers. See how our students have advanced their marketing careers with our training.
        </p>
      </div>

      <div className="relative">
        <div className="overflow-hidden rounded-2xl">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="w-full flex-shrink-0">
                <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg mx-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div className="text-center md:text-left">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-24 h-24 rounded-full object-cover mx-auto md:mx-0 mb-6"
                      />
                      <blockquote className="text-lg text-gray-700 mb-6 italic">
                        "{testimonial.testimonial}"
                      </blockquote>
                      <div className="flex justify-center md:justify-start mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="text-yellow-400 fill-current" size={20} />
                        ))}
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-lg">{testimonial.name}</div>
                        <div className="text-gray-600">{testimonial.title}</div>
                        <div className="text-purple-600 font-medium">{testimonial.company}</div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-green-400 to-green-600 rounded-2xl p-8 text-white text-center">
                      <h3 className="text-xl font-bold mb-6">Career Transformation</h3>
                      <div className="space-y-4">
                        <div>
                          <div className="text-sm opacity-90">Before</div>
                          <div className="text-2xl font-bold">{testimonial.beforeSalary}</div>
                        </div>
                        <div className="text-3xl font-bold">→</div>
                        <div>
                          <div className="text-sm opacity-90">After</div>
                          <div className="text-2xl font-bold">{testimonial.afterSalary}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all"
        >
          <ChevronLeft className="text-gray-600" size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all"
        >
          <ChevronRight className="text-gray-600" size={24} />
        </button>

        {/* Dot Indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                currentSlide === index ? 'bg-purple-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialCarousel;