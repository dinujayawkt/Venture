'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { motion } from 'framer-motion';
import PageTransition from '@/components/PageTransition';

export default function Destinations() {
  const destinations = [
    {
      id: 1,
      name: "Swiss Alps",
      country: "Switzerland",
      description: "Experience the majestic beauty of the Swiss Alps with breathtaking mountain views, pristine lakes, and charming alpine villages. Perfect for hiking, skiing, and nature photography.",
      image: "https://images.unsplash.com/photo-1529498810044-5ee4c8b9b41a?w=600&h=400&fit=crop",
      highlights: ["Mountain Hiking", "Skiing", "Lake Cruises", "Alpine Villages"],
      bestTime: "June to September"
    },
    {
      id: 2,
      name: "Maldives Beach",
      country: "Maldives",
      description: "Discover paradise on earth with crystal clear turquoise waters, pristine white sandy beaches, and luxurious overwater bungalows. Ideal for diving, snorkeling, and relaxation.",
      image: "https://images.unsplash.com/photo-1514282401047-d79a71e5e3a1?w=600&h=400&fit=crop",
      highlights: ["Beach Relaxation", "Scuba Diving", "Water Sports", "Sunset Views"],
      bestTime: "November to April"
    },
    {
      id: 3,
      name: "Amazon Rainforest",
      country: "Brazil",
      description: "Explore the world's largest tropical rainforest, home to incredible biodiversity. Experience wildlife encounters, jungle treks, and learn about indigenous cultures.",
      image: "https://images.unsplash.com/photo-1540206395-68808572332f?w=600&h=400&fit=crop",
      highlights: ["Wildlife Safari", "Jungle Trekking", "River Cruises", "Indigenous Culture"],
      bestTime: "May to October"
    },
    {
      id: 4,
      name: "Santorini",
      country: "Greece",
      description: "Fall in love with the stunning sunsets, white-washed buildings, and blue-domed churches of this iconic Greek island. Perfect for romantic getaways and photography.",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&h=400&fit=crop",
      highlights: ["Sunset Views", "Wine Tasting", "Beach Clubs", "Historical Sites"],
      bestTime: "April to November"
    },
    {
      id: 5,
      name: "Grand Canyon",
      country: "USA",
      description: "Marvel at one of the world's natural wonders with its massive gorge carved by the Colorado River. Experience hiking, helicopter tours, and stargazing.",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&h=400&fit=crop",
      highlights: ["Hiking Trails", "Helicopter Tours", "Sunset Points", "Stargazing"],
      bestTime: "March to May, September to November"
    },
    {
      id: 6,
      name: "Bali",
      country: "Indonesia",
      description: "Discover the Island of Gods with its rich culture, ancient temples, terraced rice paddies, and beautiful beaches. A perfect blend of adventure and spirituality.",
      image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=600&h=400&fit=crop",
      highlights: ["Temple Tours", "Rice Terraces", "Surfing", "Yoga Retreats"],
      bestTime: "April to October"
    },
    {
      id: 7,
      name: "Iceland",
      country: "Iceland",
      description: "Experience the land of fire and ice with glaciers, volcanoes, hot springs, and the Northern Lights. Perfect for adventure seekers and nature photographers.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
      highlights: ["Northern Lights", "Glacier Tours", "Hot Springs", "Waterfalls"],
      bestTime: "September to April for Northern Lights"
    },
    {
      id: 8,
      name: "Dubai",
      country: "UAE",
      description: "Experience luxury and innovation in this modern desert oasis. Enjoy world-class shopping, architecture, dining, and desert adventures.",
      image: "https://images.unsplash.com/photo-1512453979798-5ea769e0a10d?w=600&h=400&fit=crop",
      highlights: ["Shopping", "Desert Safari", "Burj Khalifa", "Luxury Dining"],
      bestTime: "November to March"
    }
  ];

  const DestinationCard = ({ destination, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.03 }}
      className="group cursor-pointer bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500"
    >
      <div className="relative overflow-hidden h-48">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        
        {/* Country Badge */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-sm font-semibold text-gray-800">{destination.country}</span>
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <div className="text-white">
            <div className="text-lg font-bold mb-1">{destination.name}</div>
            <div className="text-sm opacity-90">Click to explore</div>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{destination.name}</h3>
        <p className="text-gray-600 mb-4 text-sm line-clamp-3">{destination.description}</p>
        
        <div className="mb-4">
          <p className="text-sm text-gray-500 mb-1">Best Time to Visit:</p>
          <p className="text-sm font-semibold text-yellow-500">{destination.bestTime}</p>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {destination.highlights.slice(0, 2).map((highlight, idx) => (
            <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
              {highlight}
            </span>
          ))}
          {destination.highlights.length > 2 && (
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
              +{destination.highlights.length - 2} more
            </span>
          )}
        </div>
        
        <Link 
          href={`/destinations/${destination.id}`}
          className="block w-full bg-yellow-400 text-black font-semibold py-2 rounded-lg hover:bg-yellow-500 transition-colors text-center"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );

  return (
    <PageTransition>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {/* Page Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
          <div className="container mx-auto px-6 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl font-bold mb-4"
            >
              Popular Destinations
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl max-w-2xl mx-auto"
            >
              Explore our handpicked selection of the world's most beautiful and exciting travel destinations
            </motion.p>
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {destinations.map((destination, index) => (
              <DestinationCard key={destination.id} destination={destination} index={index} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </PageTransition>
  );
}
