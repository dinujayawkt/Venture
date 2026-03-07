'use client';

import { motion } from 'framer-motion';
import { MapPin, Users, Star, TrendingUp, Award, Shield } from 'lucide-react';

export default function FeaturedDestinations() {
  const stats = [
    { icon: MapPin, value: "150+", label: "Destinations", desc: "Amazing places to explore" },
    { icon: Users, value: "50K+", label: "Happy Travelers", desc: "Satisfied customers worldwide" },
    { icon: Star, value: "4.9/5", label: "Average Rating", desc: "Excellence in service" },
    { icon: TrendingUp, value: "25%", label: "Growth Rate", desc: "Growing every year" }
  ];

  const travelAreas = [
    {
      name: "Tropical Paradise",
      description: "Crystal clear waters and pristine beaches",
      highlights: ["Beach Activities", "Water Sports", "Island Hopping"]
    },
    {
      name: "Mountain Adventures",
      description: "Breathtaking peaks and hiking trails",
      highlights: ["Trekking", "Wildlife", "Photography"]
    },
    {
      name: "Cultural Heritage",
      description: "Ancient cities and historical sites",
      highlights: ["Museums", "Architecture", "Local Culture"]
    },
    {
      name: "Urban Exploration",
      description: "Modern cities and vibrant nightlife",
      highlights: ["Shopping", "Dining", "Entertainment"]
    }
  ];

  const companies = [
    { name: "TravelPro", logo: "TP" },
    { name: "AdventureCo", logo: "AC" },
    { name: "ExploreMore", logo: "EM" },
    { name: "Wanderlust", logo: "WL" },
    { name: "NatureTrips", logo: "NT" }
  ];

  return (
    <section id="featured-destinations" className="py-20 relative overflow-hidden bg-white">
      {/* No Background - White Section */}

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
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            With over 15 years of experience in sustainable tourism, we've perfected the art of creating 
            unforgettable adventures while preserving our planet's natural beauty. Our expert team of 
            naturalists and local guides ensure every journey is both educational and transformative. 
            We partner with local communities to provide authentic experiences that support conservation 
            efforts and cultural preservation. From pristine beaches to majestic mountains, every destination 
            is carefully selected to minimize environmental impact while maximizing your connection with nature.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center p-6 bg-gray-50 rounded-xl shadow-lg hover:shadow-2xl transition-all"
            >
              <stat.icon className="w-12 h-12 text-black mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-800 mb-2">{stat.value}</div>
              <div className="text-lg font-semibold text-gray-700 mb-2">{stat.label}</div>
              <div className="text-sm text-gray-600">{stat.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Popular Travel Areas */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-gray-800 text-center mb-12">
            Most Popular Travel Areas
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {travelAreas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 30px rgba(251, 191, 36, 0.5)"
                }}
                className="relative bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-xl cursor-pointer overflow-hidden group"
              >
                {/* Aura Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-200 to-orange-200 opacity-0 group-hover:opacity-20 transition-opacity"></div>
                
                <div className="relative z-10">
                  <h4 className="text-xl font-bold text-gray-800 mb-3">{area.name}</h4>
                  <p className="text-gray-600 mb-4 text-sm">{area.description}</p>
                  <div className="space-y-2">
                    {area.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></div>
                        {highlight}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Trusted Companies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold text-gray-800 mb-6">
            Trusted by Leading Travel Companies
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12">
            We partner with the world's most respected travel companies to bring you the best experiences. 
            Our trusted network ensures quality service and unforgettable adventures across the globe.
          </p>
          
          {/* Floating Logos */}
          <div className="flex flex-wrap justify-center items-center gap-8">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                animate={{
                  y: [0, -10, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.2,
                  ease: "easeInOut"
                }}
                className="bg-white px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                  {company.logo}
                </div>
                <div className="text-sm text-gray-600 mt-2">{company.name}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
