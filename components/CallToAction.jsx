'use client';

import { motion } from 'framer-motion';
import { Plane, MapPin, Calendar, Users, Star, ArrowRight } from 'lucide-react';

export default function CallToAction() {
  const benefits = [
    { icon: Plane, title: "500+ Destinations", desc: "Explore the world with our extensive network" },
    { icon: Users, title: "50K+ Happy Travelers", desc: "Join satisfied customers worldwide" },
    { icon: Star, title: "4.9/5 Rating", desc: "Excellence in travel experiences" },
    { icon: Calendar, title: "Flexible Booking", desc: "Easy changes and cancellations" }
  ];

  const destinations = [
    { name: "Bali", image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=200&h=150&fit=crop" },
    { name: "Paris", image: "https://images.unsplash.com/photo-1502602898657-3e9b6014a652?w=200&h=150&fit=crop" },
    { name: "Dubai", image: "https://images.unsplash.com/photo-1512453979798-5ea769e0a10d?w=200&h=150&fit=crop" },
    { name: "New York", image: "https://images.unsplash.com/photo-1496442226666-8ee4c53112aa?w=200&h=150&fit=crop" }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full"
        />
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/10 rounded-full"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready for Your Next Adventure?
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Join thousands of satisfied travelers who have experienced the world with Wild Nature. 
              Book your dream vacation today and save up to 20% on selected packages!
            </p>

            {/* Benefits Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white/20 backdrop-blur-sm p-4 rounded-lg"
                >
                  <benefit.icon className="w-6 h-6 text-white mb-2" />
                  <h4 className="text-white font-semibold text-sm">{benefit.title}</h4>
                  <p className="text-white/80 text-xs">{benefit.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-gray-800 font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition-all flex items-center justify-center group"
              >
                Book Now
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white font-bold px-8 py-4 rounded-lg hover:bg-white hover:text-gray-800 transition-all"
              >
                Learn More
              </motion.button>
            </div>
          </motion.div>

          {/* Right Content - Destinations */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              <h3 className="text-2xl font-bold text-white mb-6 text-center">
                Trending Destinations
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {destinations.map((dest, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="relative overflow-hidden rounded-lg cursor-pointer group"
                  >
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-32 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute bottom-2 left-2 text-white font-semibold">
                      {dest.name}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Special Offer Badge */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="mt-6 bg-white/20 backdrop-blur-sm p-4 rounded-lg text-center"
              >
                <div className="text-white font-bold text-lg mb-1">Limited Time Offer</div>
                <div className="text-3xl font-bold text-yellow-300">20% OFF</div>
                <div className="text-white/80 text-sm">Use code: ADVENTURE20</div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 pt-8 border-t border-white/20"
        >
          <div className="flex flex-wrap justify-center items-center gap-8 text-white text-center">
            <div>
              <div className="text-3xl font-bold">24/7</div>
              <div className="text-sm opacity-80">Customer Support</div>
            </div>
            <div>
              <div className="text-3xl font-bold">Free</div>
              <div className="text-sm opacity-80">Cancellation Policy</div>
            </div>
            <div>
              <div className="text-3xl font-bold">Best Price</div>
              <div className="text-sm opacity-80">Guarantee</div>
            </div>
            <div>
              <div className="text-3xl font-bold">Secure</div>
              <div className="text-sm opacity-80">Booking</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
