'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import PageTransition from '@/components/PageTransition';
import { MapPin, Star, Clock, Users, DollarSign } from 'lucide-react';

export default function Destinations() {
  const destinations = [
    {
      id: 1,
      name: "Bali, Indonesia",
      description: "Tropical paradise with pristine beaches, ancient temples, and vibrant culture",
      image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=600&h=400&fit=crop",
      rating: 4.9,
      duration: "7 Days",
      price: "$1,299",
      groupSize: "Max 15",
      highlights: ["Beach Activities", "Temple Tours", "Cultural Experiences"]
    },
    {
      id: 2,
      name: "Swiss Alps, Switzerland",
      description: "Majestic mountain peaks, world-class skiing, and charming alpine villages",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
      rating: 4.8,
      duration: "10 Days",
      price: "$2,499",
      groupSize: "Max 12",
      highlights: ["Mountain Hiking", "Skiing", "Scenic Train Rides"]
    },
    {
      id: 3,
      name: "Santorini, Greece",
      description: "Stunning sunsets, white-washed buildings, and crystal-clear Mediterranean waters",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&h=400&fit=crop",
      rating: 4.9,
      duration: "5 Days",
      price: "$1,599",
      groupSize: "Max 20",
      highlights: ["Sunset Views", "Wine Tasting", "Island Hopping"]
    },
    {
      id: 4,
      name: "Kyoto, Japan",
      description: "Ancient temples, traditional gardens, and the beauty of Japanese culture",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&h=400&fit=crop",
      rating: 4.7,
      duration: "8 Days",
      price: "$2,199",
      groupSize: "Max 10",
      highlights: ["Temple Visits", "Cherry Blossoms", "Traditional Arts"]
    },
    {
      id: 5,
      name: "Dubai, UAE",
      description: "Modern marvels, luxury shopping, and desert adventures in the Arabian Gulf",
      image: "https://images.unsplash.com/photo-1512453979798-5ea769e0a10d?w=600&h=400&fit=crop",
      rating: 4.6,
      duration: "6 Days",
      price: "$1,899",
      groupSize: "Max 25",
      highlights: ["Desert Safari", "Shopping", "Burj Khalifa"]
    },
    {
      id: 6,
      name: "New Zealand",
      description: "Breathtaking landscapes, adventure sports, and Maori cultural experiences",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
      rating: 4.9,
      duration: "14 Days",
      price: "$3,299",
      groupSize: "Max 8",
      highlights: ["Hobbiton Tour", "Bungee Jumping", "Milford Sound"]
    }
  ];

  const DestinationCard = ({ destination, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, y: -10 }}
      className="bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer group"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
        
        {/* Rating Badge */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <div className="flex items-center">
            <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
            <span className="text-sm font-semibold">{destination.rating}</span>
          </div>
        </div>

        {/* Duration Badge */}
        <div className="absolute top-4 left-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full">
          <span className="text-sm font-bold">{destination.duration}</span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{destination.name}</h3>
        <p className="text-gray-600 mb-4">{destination.description}</p>

        {/* Highlights */}
        <div className="flex flex-wrap gap-2 mb-4">
          {destination.highlights.map((highlight, idx) => (
            <span key={idx} className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
              {highlight}
            </span>
          ))}
        </div>

        {/* Details */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Users className="w-4 h-4 mr-1" />
            {destination.groupSize}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="w-4 h-4 mr-1" />
            {destination.duration}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <DollarSign className="w-4 h-4 mr-1" />
            {destination.price}
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-3 rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-all"
        >
          Explore Destination
        </motion.button>
      </div>
    </motion.div>
  );

  return (
    <>
      <Navbar />
      <PageTransition>
        <div className="min-h-screen bg-gray-50">
          {/* Hero Section */}
          <div className="relative h-96 bg-cover bg-center" 
               style={{ backgroundImage: "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&h=600&fit=crop')" }}>
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative z-10 h-full flex items-center justify-center text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                  Discover Amazing Destinations
                </h1>
                <p className="text-xl text-white/90 max-w-2xl mx-auto">
                  Explore the world's most beautiful places with our curated selection of destinations
                </p>
              </motion.div>
            </div>
          </div>

          {/* Destinations Grid */}
          <div className="container mx-auto px-6 py-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                Popular Destinations
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Handpicked destinations that offer unforgettable experiences
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {destinations.map((destination, index) => (
                <DestinationCard key={destination.id} destination={destination} index={index} />
              ))}
            </div>
          </div>
        </div>
      </PageTransition>
    </>
  );
}
