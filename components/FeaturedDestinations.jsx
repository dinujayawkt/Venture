'use client';

import { motion } from 'framer-motion';
import { MapPin, Users, Star, TrendingUp } from 'lucide-react';

export default function FeaturedDestinations() {
  const stats = [
    { 
      icon: MapPin, 
      label: 'Destinations', 
      value: '150+', 
      color: 'text-black',
      description: 'Handpicked locations worldwide'
    },
    { 
      icon: Users, 
      label: 'Happy Travelers', 
      value: '50K+', 
      color: 'text-black',
      description: 'Satisfied customers globally'
    },
    { 
      icon: Star, 
      label: 'Average Rating', 
      value: '4.9/5', 
      color: 'text-black',
      description: 'Excellence in service'
    },
    { 
      icon: TrendingUp, 
      label: 'Growth Rate', 
      value: '95%', 
      color: 'text-black',
      description: 'Year-over-year growth'
    }
  ];

  const popularAreas = [
    {
      name: "Swiss Alps Region",
      visitors: "2.5M yearly",
      image: "https://images.unsplash.com/photo-1529498810044-5ee4c8b9b41a?w=400&h=300&fit=crop",
      highlights: ["Mountain Hiking", "Skiing", "Lake Cruises"],
      description: "Experience breathtaking mountain views and pristine alpine lakes"
    },
    {
      name: "Maldives Paradise",
      visitors: "1.8M yearly", 
      image: "https://images.unsplash.com/photo-1514282401047-d79a71e5e3a1?w=400&h=300&fit=crop",
      highlights: ["Beach Relaxation", "Scuba Diving", "Water Sports"],
      description: "Crystal clear waters and luxury overwater bungalows"
    },
    {
      name: "Amazon Basin",
      visitors: "3.2M yearly",
      image: "https://images.unsplash.com/photo-1540206395-68808572332f?w=400&h=300&fit=crop",
      highlights: ["Wildlife Safari", "Jungle Trekking", "River Cruises"],
      description: "World's largest tropical rainforest with incredible biodiversity"
    }
  ];

  const TravelAreaCard = ({ area, index }) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ scale: 1.05 }}
      className="group relative cursor-pointer bg-white rounded-xl shadow-xl overflow-hidden"
    >
      {/* Aura Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="relative overflow-hidden h-48">
        <img
          src={area.image}
          alt={area.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="absolute bottom-4 left-4 text-white">
          <div className="text-lg font-bold">{area.name}</div>
          <div className="text-sm opacity-90">{area.visitors}</div>
          <div className="text-xs opacity-80 mt-1">{area.description}</div>
        </div>
      </div>
      <div className="p-6">
        <div className="flex flex-wrap gap-2">
          {area.highlights.map((highlight, idx) => (
            <span key={idx} className="text-xs bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">
              {highlight}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );

  return (
    <section id="featured-destinations" className="py-20 relative overflow-hidden min-h-screen">
      {/* Beach Background */}
      <div className="absolute inset-0 -z-10">
        <div className="w-full h-full bg-cover bg-center bg-no-repeat" 
             style={{
               backgroundImage: "url('https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1920&h=1080&fit=crop')",
               backgroundSize: 'cover',
               backgroundPosition: 'center',
               backgroundRepeat: 'no-repeat',
               minHeight: '100vh'
             }}>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Why Choose Wild Nature
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            We're not just a travel company - we're your gateway to unforgettable experiences. 
            With years of expertise in creating memorable journeys, we've established ourselves as 
            the trusted partner for travelers seeking authentic adventures around the globe. 
            Our commitment to excellence, sustainability, and customer satisfaction sets us apart 
            in the competitive travel industry. Every journey with us is carefully crafted to 
            ensure you experience the world in its most authentic and beautiful form.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
                <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                <div className="text-sm text-gray-600 font-semibold mb-1">{stat.label}</div>
                <div className="text-xs text-gray-500">{stat.description}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Popular Areas Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Most Popular Travel Areas
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {popularAreas.map((area, index) => (
              <TravelAreaCard key={index} area={area} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Client Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20"
        >
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">
            Trusted by Leading Travel Companies
          </h3>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            We've built strong partnerships with the world's most reputable travel companies, 
            ensuring our customers receive the best service and value. These industry leaders 
            trust us to deliver exceptional experiences to their clients.
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-8">
            {['EXPEDIA', 'BOOKING.COM', 'AIRBNB', 'TRIPADVISOR', 'KAYAK'].map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                animate={{ y: [0, -10, 0] }}
                transition={{ 
                  duration: 2, 
                  delay: index * 0.2,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                className="text-2xl font-bold text-gray-400 hover:text-gray-600 transition-colors"
              >
                {company}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
