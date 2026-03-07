'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "New York, USA",
      text: "The mountain adventure tour was absolutely incredible! The guides were knowledgeable and the scenery was breathtaking. I've never experienced anything like this before.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      tour: "Mountain Adventure"
    },
    {
      id: 2,
      name: "Michael Chen",
      location: "Toronto, Canada",
      text: "Best vacation ever! The beach paradise package exceeded all our expectations. Everything was perfectly organized and the resort was amazing.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      tour: "Beach Paradise"
    },
    {
      id: 3,
      name: "Emma Wilson",
      location: "London, UK",
      text: "The wildlife safari was a once-in-a-lifetime experience. Saw so many amazing animals and learned so much about conservation.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      tour: "Wildlife Safari"
    },
    {
      id: 4,
      name: "Carlos Rodriguez",
      location: "Madrid, Spain",
      text: "Amazing cultural experience! The heritage tour opened my eyes to so much history and tradition. The local guides were fantastic.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      tour: "Cultural Heritage"
    },
    {
      id: 5,
      name: "Yuki Tanaka",
      location: "Tokyo, Japan",
      text: "Island hopping was the perfect escape! Each island had its own unique charm and the beaches were pristine. Highly recommend!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df12?w=100&h=100&fit=crop&crop=face",
      tour: "Island Hopping"
    },
    {
      id: 6,
      name: "James Mitchell",
      location: "Sydney, Australia",
      text: "The desert explorer tour was magical! Sleeping under the stars and experiencing Bedouin culture was unforgettable. Professional team!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
      tour: "Desert Explorer"
    }
  ];

  const TestimonialCard = ({ testimonial, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 relative"
    >
      <Quote className="absolute top-4 right-4 w-8 h-8 text-yellow-400 opacity-20" />
      
      <div className="flex items-center mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
        ))}
      </div>
      
      <p className="text-gray-600 mb-6 italic leading-relaxed">
        "{testimonial.text}"
      </p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <img
            src={testimonial.image}
            alt={testimonial.name}
            className="w-12 h-12 rounded-full mr-4 border-2 border-yellow-400"
          />
          <div>
            <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
            <p className="text-gray-500 text-sm">{testimonial.location}</p>
          </div>
        </div>
        <div className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
          {testimonial.tour}
        </div>
      </div>
    </motion.div>
  );

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Hiking Background */}
      <div className="absolute inset-0">
        <div className="w-full h-full bg-cover bg-center bg-no-repeat" 
             style={{
               backgroundImage: "url('https://images.unsplash.com/photo-1551632811-561732d1e306?w=1920&h=1080&fit=crop')"
             }}>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            What Our Travelers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real experiences from real travelers who chose Wild Nature for their adventures
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="flex flex-wrap justify-center items-center gap-8 text-gray-600">
            <div className="flex items-center">
              <Star className="w-5 h-5 text-yellow-400 fill-current mr-2" />
              <span className="font-semibold">4.9/5 Average Rating</span>
            </div>
            <div className="flex items-center">
              <span className="font-semibold">10,000+</span>
              <span className="ml-2">Happy Customers</span>
            </div>
            <div className="flex items-center">
              <span className="font-semibold">98%</span>
              <span className="ml-2">Would Book Again</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
