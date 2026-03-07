'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import PageTransition from '@/components/PageTransition';
import { Calendar, Users, MapPin, Star, Clock, DollarSign, Check, X, ArrowRight } from 'lucide-react';

export default function TourPackageDetails({ params }) {
  // Mock package data - in real app this would come from API/database
  const packageData = {
    id: 1,
    name: "Tropical Paradise Escape",
    description: "Experience the ultimate tropical getaway with our 7-day Maldives paradise package. Stay in luxurious overwater villas, enjoy pristine beaches, and indulge in world-class spa treatments.",
    image: "https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=1200&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1512453979798-5ea769e0a10d?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop"
    ],
    rating: 4.9,
    duration: "7 Days",
    price: "$2,499",
    originalPrice: "$2,999",
    groupSize: "Max 20",
    difficulty: "Easy",
    destinations: ["Maldives", "Male", "Maafushi"],
    highlights: [
      "Overwater Villa Accommodation",
      "All-Inclusive Meals",
      "Daily Spa Treatments",
      "Water Sports Activities",
      "Sunset Cruises",
      "Island Hopping Tours"
    ],
    includes: [
      "Luxury Overwater Villa",
      "All Meals (Breakfast, Lunch, Dinner)",
      "Airport Transfers",
      "Daily Spa Treatment",
      "Water Sports Equipment",
      "Guided Island Tours",
      "Sunset Cruise",
      "Travel Insurance"
    ],
    excludes: [
      "International Flights",
      "Personal Expenses",
      "Alcoholic Beverages",
      "Additional Activities",
      "Travel Visa"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Paradise",
        description: "Arrive at Male International Airport, transfer to your overwater villa, welcome dinner, and orientation.",
        activities: ["Airport Transfer", "Villa Check-in", "Welcome Dinner", "Beach Walk"]
      },
      {
        day: 2,
        title: "Island Exploration",
        description: "Guided tour of Maafushi island, local market visit, and traditional Maldivian lunch.",
        activities: ["Island Tour", "Market Visit", "Local Lunch", "Snorkeling"]
      },
      {
        day: 3,
        title: "Water Sports Day",
        description: "Full day of water activities including jet skiing, parasailing, and deep-sea fishing.",
        activities: ["Jet Skiing", "Parasailing", "Deep Sea Fishing", "Beach Volleyball"]
      },
      {
        day: 4,
        title: "Spa & Relaxation",
        description: "Morning spa treatment, afternoon yoga session, and sunset meditation on the beach.",
        activities: ["Spa Treatment", "Yoga Session", "Meditation", "Sunset Viewing"]
      },
      {
        day: 5,
        title: "Marine Life Discovery",
        description: "Snorkeling with manta rays, dolphin watching, and underwater photography session.",
        activities: ["Manta Ray Snorkeling", "Dolphin Watching", "Underwater Photography", "Marine Biology Talk"]
      },
      {
        day: 6,
        title: "Cultural Experience",
        description: "Visit local fishing village, traditional Maldivian cooking class, and cultural performance.",
        activities: ["Fishing Village Visit", "Cooking Class", "Cultural Show", "Traditional Games"]
      },
      {
        day: 7,
        title: "Departure",
        description: "Final breakfast, souvenir shopping, and transfer to airport for departure.",
        activities: ["Breakfast", "Shopping", "Airport Transfer", "Farewell"]
      }
    ]
  };

  return (
    <>
      <Navbar />
      <PageTransition>
        <div className="min-h-screen bg-gray-50">
          {/* Hero Section */}
          <div className="relative h-96 bg-cover bg-center" 
               style={{ backgroundImage: `url('${packageData.image}')` }}>
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative z-10 h-full flex items-center justify-center text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                  {packageData.name}
                </h1>
                <p className="text-xl text-white/90 max-w-2xl mx-auto">
                  {packageData.description}
                </p>
              </motion.div>
            </div>
          </div>

          {/* Package Overview */}
          <div className="container mx-auto px-6 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-12">
                {/* Gallery */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <h2 className="text-3xl font-bold text-gray-800 mb-6">Gallery</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {packageData.gallery.map((image, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                        className="relative overflow-hidden rounded-lg cursor-pointer"
                      >
                        <img
                          src={image}
                          alt={`Gallery image ${index + 1}`}
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="text-white font-semibold">View Full Size</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Highlights */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <h2 className="text-3xl font-bold text-gray-800 mb-6">Package Highlights</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {packageData.highlights.map((highlight, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="flex items-start bg-white p-4 rounded-lg shadow"
                      >
                        <Check className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{highlight}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Itinerary */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <h2 className="text-3xl font-bold text-gray-800 mb-6">7-Day Itinerary</h2>
                  <div className="space-y-6">
                    {packageData.itinerary.map((day, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="bg-white p-6 rounded-lg shadow"
                      >
                        <div className="flex items-start mb-4">
                          <div className="bg-yellow-400 text-gray-900 w-12 h-12 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                            {day.day}
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">{day.title}</h3>
                            <p className="text-gray-600 mb-4">{day.description}</p>
                            <div className="flex flex-wrap gap-2">
                              {day.activities.map((activity, idx) => (
                                <span key={idx} className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                                  {activity}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Sidebar */}
              <div className="space-y-8">
                {/* Booking Card */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="bg-white p-6 rounded-2xl shadow-xl sticky top-6"
                >
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <Star className="w-5 h-5 text-yellow-500 fill-current mr-1" />
                        <span className="font-semibold">{packageData.rating}</span>
                      </div>
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                        Available
                      </span>
                    </div>
                    <div className="flex items-baseline mb-4">
                      <span className="text-3xl font-bold text-yellow-500">{packageData.price}</span>
                      <span className="text-gray-500 line-through ml-2 text-sm">{packageData.originalPrice}</span>
                    </div>
                    <span className="text-gray-500 text-sm">per person</span>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      {packageData.duration}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="w-4 h-4 mr-2" />
                      {packageData.groupSize}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="w-4 h-4 mr-2" />
                      {packageData.destinations.join(", ")}
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-3 rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-all flex items-center justify-center mb-4"
                  >
                    Book Now
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </motion.button>

                  <button className="w-full border-2 border-yellow-400 text-yellow-500 font-bold py-3 rounded-lg hover:bg-yellow-50 transition-all">
                    Save to Wishlist
                  </button>
                </motion.div>

                {/* Includes/Excludes */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="bg-white p-6 rounded-2xl shadow-xl"
                >
                  <h3 className="text-xl font-bold text-gray-800 mb-4">What's Included</h3>
                  <div className="space-y-2 mb-6">
                    {packageData.includes.map((item, index) => (
                      <div key={index} className="flex items-center text-sm text-gray-600">
                        <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-4">What's Not Included</h3>
                  <div className="space-y-2">
                    {packageData.excludes.map((item, index) => (
                      <div key={index} className="flex items-center text-sm text-gray-600">
                        <X className="w-4 h-4 text-red-500 mr-2 flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </PageTransition>
    </>
  );
}
