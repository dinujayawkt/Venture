'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import PageTransition from '@/components/PageTransition';
import { Calendar, Users, MapPin, Star, Clock, DollarSign } from 'lucide-react';

export default function TourPackages() {
  const packages = [
    {
      id: 1,
      name: "Tropical Paradise Escape",
      description: "7 days of pure bliss in the Maldives with overwater villas and pristine beaches",
      image: "https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=600&h=400&fit=crop",
      rating: 4.9,
      duration: "7 Days",
      price: "$2,499",
      originalPrice: "$2,999",
      groupSize: "Max 20",
      difficulty: "Easy",
      includes: ["All Meals", "Water Sports", "Spa Treatment", "Airport Transfer"],
      destinations: ["Maldives", "Male", "Maafushi"]
    },
    {
      id: 2,
      name: "European Grand Tour",
      description: "14 days exploring 6 European countries with guided tours and cultural experiences",
      image: "https://images.unsplash.com/photo-1512453979798-5ea769e0a10d?w=600&h=400&fit=crop",
      rating: 4.8,
      duration: "14 Days",
      price: "$4,999",
      originalPrice: "$5,999",
      groupSize: "Max 30",
      difficulty: "Moderate",
      includes: ["Hotels", "Transport", "City Tours", "Museum Entry"],
      destinations: ["Paris", "Rome", "Barcelona", "Amsterdam", "Berlin", "Vienna"]
    },
    {
      id: 3,
      name: "African Safari Adventure",
      description: "10 days of wildlife viewing in Kenya and Tanzania with luxury lodges",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&h=400&fit=crop",
      rating: 4.7,
      duration: "10 Days",
      price: "$3,799",
      originalPrice: "$4,299",
      groupSize: "Max 12",
      difficulty: "Moderate",
      includes: ["Game Drives", "Lodging", "Meals", "Guide"],
      destinations: ["Nairobi", "Serengeti", "Ngorongoro", "Masai Mara"]
    },
    {
      id: 4,
      name: "Asian Cultural Journey",
      description: "12 days exploring temples, markets, and traditions across Southeast Asia",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
      rating: 4.6,
      duration: "12 Days",
      price: "$2,899",
      originalPrice: "$3,399",
      groupSize: "Max 18",
      difficulty: "Easy",
      includes: ["Hotels", "Flights", "Tours", "Meals"],
      destinations: ["Bangkok", "Siem Reap", "Hanoi", "Luang Prabang"]
    },
    {
      id: 5,
      name: "Mountain Expedition",
      description: "8 days of trekking in the Himalayas with experienced Sherpa guides",
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&h=400&fit=crop",
      rating: 4.8,
      duration: "8 Days",
      price: "$1,999",
      originalPrice: "$2,499",
      groupSize: "Max 8",
      difficulty: "Hard",
      includes: ["Camping Gear", "Meals", "Guide", "Permits"],
      destinations: ["Kathmandu", "Everest Base Camp", "Namche Bazaar"]
    },
    {
      id: 6,
      name: "Caribbean Island Hopping",
      description: "10 days sailing through the Caribbean islands with snorkeling and beach parties",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
      rating: 4.9,
      duration: "10 Days",
      price: "$3,299",
      originalPrice: "$3,799",
      groupSize: "Max 16",
      difficulty: "Easy",
      includes: ["Yacht Charter", "Meals", "Snorkeling Gear", "Island Tours"],
      destinations: ["Barbados", "St. Lucia", "Martinique", "Grenada"]
    }
  ];

  const PackageCard = ({ pkg, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.03, y: -5 }}
      className="bg-white rounded-2xl shadow-xl overflow-hidden group"
    >
      <div className="relative">
        <img
          src={pkg.image}
          alt={pkg.name}
          className="w-full h-56 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <div className="bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-sm font-bold">
            {pkg.difficulty}
          </div>
          <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold">
            {pkg.duration}
          </div>
        </div>

        {/* Rating */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <div className="flex items-center">
            <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
            <span className="text-sm font-semibold">{pkg.rating}</span>
          </div>
        </div>

        {/* Discount Badge */}
        {pkg.originalPrice && (
          <div className="absolute bottom-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
            {Math.round((1 - parseFloat(pkg.price.replace('$', '')) / parseFloat(pkg.originalPrice.replace('$', ''))) * 100)}% OFF
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{pkg.name}</h3>
        <p className="text-gray-600 mb-4">{pkg.description}</p>

        {/* Destinations */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {pkg.destinations.map((dest, idx) => (
              <span key={idx} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                {dest}
              </span>
            ))}
          </div>
        </div>

        {/* Includes */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Includes:</h4>
          <div className="grid grid-cols-2 gap-2">
            {pkg.includes.map((item, idx) => (
              <div key={idx} className="flex items-center text-sm text-gray-600">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Users className="w-4 h-4 mr-2" />
            {pkg.groupSize}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="w-4 h-4 mr-2" />
            {pkg.destinations.length} Destinations
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-baseline">
              <span className="text-3xl font-bold text-yellow-500">{pkg.price}</span>
              {pkg.originalPrice && (
                <span className="text-gray-500 line-through ml-2 text-sm">{pkg.originalPrice}</span>
              )}
            </div>
            <span className="text-gray-500 text-sm">per person</span>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-3 rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-all"
        >
          Book This Package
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
               style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=600&fit=crop')" }}>
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative z-10 h-full flex items-center justify-center text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                  Tour Packages
                </h1>
                <p className="text-xl text-white/90 max-w-2xl mx-auto">
                  All-inclusive travel packages designed for unforgettable experiences
                </p>
              </motion.div>
            </div>
          </div>

          {/* Packages Grid */}
          <div className="container mx-auto px-6 py-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                Featured Packages
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Carefully curated packages that offer the best value and experiences
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages.map((pkg, index) => (
                <PackageCard key={pkg.id} pkg={pkg} index={index} />
              ))}
            </div>
          </div>
        </div>
      </PageTransition>
    </>
  );
}
