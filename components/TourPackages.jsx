'use client';

import { motion } from 'framer-motion';
import { Calendar, Users, MapPin, Clock, Star, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function TourPackages() {
  const packageImages = [
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&h=1080&fit=crop",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop",
    "https://images.unsplash.com/photo-1469474968028-566101f77c9c?w=1920&h=1080&fit=crop",
    "https://images.unsplash.com/photo-1513475382585-d35e4d032b48?w=1920&h=1080&fit=crop"
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % packageImages.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, []);

  const packages = [
    {
      id: 1,
      name: "Mountain Adventure",
      duration: "7 Days",
      price: "$1,299",
      originalPrice: "$1,599",
      description: "Experience the thrill of mountain climbing and hiking",
      image: "https://images.unsplash.com/photo-1464822759844-d150baec0494?w=400&h=250&fit=crop",
      rating: 4.8,
      groupSize: "Max 12",
      difficulty: "Moderate",
      highlights: ["Summit Achievement", "Wildlife Photography"],
      discount: 20,
      badge: "BESTSELLER"
    },
    {
      id: 2,
      name: "Beach Paradise",
      duration: "5 Days",
      price: "$999",
      originalPrice: "$1,299",
      description: "Relax on pristine beaches and enjoy water sports",
      image: "https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=400&h=250&fit=crop",
      rating: 4.9,
      groupSize: "Max 20",
      difficulty: "Easy",
      highlights: ["Sunset Views", "Water Activities"],
      discount: 25,
      badge: "POPULAR"
    },
    {
      id: 3,
      name: "Wildlife Safari",
      duration: "10 Days",
      price: "$2,499",
      originalPrice: "$2,999",
      description: "Get up close with exotic animals in their natural habitat",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&h=250&fit=crop",
      rating: 4.7,
      groupSize: "Max 8",
      difficulty: "Easy",
      highlights: ["Big Five Safari", "Cultural Experience"],
      discount: 17,
      badge: "PREMIUM"
    }
  ];

  const UniquePackageCard = ({ pkg, index }) => (
    <motion.div
      initial={{ opacity: 0, rotateY: 180 }}
      whileInView={{ opacity: 1, rotateY: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      whileHover={{ rotateY: 10, scale: 1.05 }}
      className="group relative bg-white rounded-2xl shadow-2xl overflow-hidden transform-gpu"
      style={{ perspective: '1000px' }}
    >
      {/* Badge */}
      <div className="absolute top-4 left-4 z-10">
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold">
          {pkg.badge}
        </div>
      </div>

      {/* Image with unique overlay */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/70"></div>
        
        {/* Floating elements */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full"
        >
          <span className="text-sm font-semibold text-gray-800">{pkg.duration}</span>
        </motion.div>

        {/* Rating */}
        <div className="absolute bottom-4 left-4 flex items-center bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
          <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
          <span className="text-sm font-semibold">{pkg.rating}</span>
        </div>
      </div>

      {/* Content with unique layout */}
      <div className="p-6 relative">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-1">{pkg.name}</h3>
            <p className="text-gray-600 text-sm">{pkg.description}</p>
          </div>
          <div className="text-right">
            <div className="flex items-baseline">
              <span className="text-3xl font-bold text-yellow-500">{pkg.price}</span>
              <span className="text-gray-500 line-through ml-2 text-sm">{pkg.originalPrice}</span>
            </div>
            <span className="text-gray-500 text-xs">per person</span>
          </div>
        </div>

        {/* Features with icons */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Users className="w-4 h-4 text-black mr-2" />
            {pkg.groupSize}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="w-4 h-4 text-black mr-2" />
            {pkg.difficulty}
          </div>
        </div>

        {/* Highlights */}
        <div className="flex flex-wrap gap-2 mb-6">
          {pkg.highlights.map((highlight, idx) => (
            <span key={idx} className="text-xs bg-gradient-to-r from-yellow-100 to-orange-100 text-yellow-800 px-2 py-1 rounded-full">
              {highlight}
            </span>
          ))}
        </div>

        {/* Action button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-gradient-to-r from-black to-gray-800 text-white font-bold py-3 rounded-lg hover:from-gray-800 hover:to-black transition-all flex items-center justify-center group"
        >
          View Details
          <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
        </motion.button>
      </div>
    </motion.div>
  );

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Hero Slider Background */}
      <div className="absolute inset-0 -z-10">
        <div className="w-full h-full bg-cover bg-center bg-no-repeat transition-all duration-1000" 
             style={{
               backgroundImage: `url('${packageImages[currentImageIndex]}')`,
               backgroundSize: 'cover',
               backgroundPosition: 'center',
               backgroundRepeat: 'no-repeat'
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
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Tour Packages
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Choose from our carefully curated tour packages for the perfect vacation
          </p>
        </motion.div>

        {/* Unique Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {packages.map((pkg, index) => (
            <UniquePackageCard key={pkg.id} pkg={pkg} index={index} />
          ))}
        </div>

        {/* Enhanced Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { 
              icon: Zap, 
              title: "Best Price Guarantee", 
              desc: "Find a lower price? We'll match it! Our price match guarantee ensures you get the best deal on your dream vacation.",
              detail: "Valid for 30 days after booking"
            },
            { 
              icon: Calendar, 
              title: "Flexible Booking", 
              desc: "Free changes up to 24 hours before departure. Life happens, and we understand that plans can change.",
              detail: "No hidden fees or penalties"
            },
            { 
              icon: Clock, 
              title: "24/7 Support", 
              desc: "Travel assistance whenever you need it. Our dedicated support team is always ready to help you.",
              detail: "Available in 10+ languages"
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center p-6 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-2xl transition-all border border-gray-100"
            >
              <feature.icon className="w-12 h-12 text-black mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm mb-2">{feature.desc}</p>
              <p className="text-xs text-gray-500 italic">{feature.detail}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
