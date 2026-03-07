'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import PageTransition from '@/components/PageTransition';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      value: "info@wildnature.com",
      description: "We'll respond within 24 hours"
    },
    {
      icon: Phone,
      title: "Call Us",
      value: "+1 (555) 123-4567",
      description: "Mon-Fri 9AM-6PM EST"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      value: "123 Adventure St, Nature City, NC 12345",
      description: "Office hours: Mon-Fri 9AM-5PM"
    },
    {
      icon: Clock,
      title: "Support Hours",
      value: "24/7 Emergency Support",
      description: "Always available for urgent matters"
    }
  ];

  const offices = [
    {
      city: "New York",
      address: "123 Broadway, New York, NY 10001",
      phone: "+1 (212) 555-0123",
      email: "newyork@wildnature.com"
    },
    {
      city: "London",
      address: "456 Oxford Street, London, UK W1C 1AP",
      phone: "+44 20 7123 4567",
      email: "london@wildnature.com"
    },
    {
      city: "Tokyo",
      address: "789 Shibuya, Tokyo, Japan 150-0002",
      phone: "+81 3-1234-5678",
      email: "tokyo@wildnature.com"
    },
    {
      city: "Sydney",
      address: "321 George Street, Sydney, NSW 2000",
      phone: "+61 2 9876 5432",
      email: "sydney@wildnature.com"
    }
  ];

  return (
    <>
      <Navbar />
      <PageTransition>
        <div className="min-h-screen bg-gray-50">
          {/* Hero Section */}
          <div className="relative h-96 bg-cover bg-center" 
               style={{ backgroundImage: "url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1920&h=600&fit=crop')" }}>
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative z-10 h-full flex items-center justify-center text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                  Get in Touch
                </h1>
                <p className="text-xl text-white/90 max-w-2xl mx-auto">
                  We're here to help you plan your perfect adventure
                </p>
              </motion.div>
            </div>
          </div>

          {/* Contact Info Section */}
          <div className="container mx-auto px-6 py-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
            >
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all text-center"
                >
                  <info.icon className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{info.title}</h3>
                  <p className="text-gray-600 mb-1">{info.value}</p>
                  <p className="text-sm text-gray-500">{info.description}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Contact Form and Map */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-white p-8 rounded-2xl shadow-xl"
              >
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Send us a Message</h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent">
                      <option>General Inquiry</option>
                      <option>Booking Question</option>
                      <option>Technical Support</option>
                      <option>Partnership</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      rows="4"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      placeholder="Tell us about your travel plans..."
                    ></textarea>
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-3 rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-all flex items-center justify-center"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </motion.button>
                </form>
              </motion.div>

              {/* Map */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-white p-8 rounded-2xl shadow-xl"
              >
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Find Us</h2>
                <div className="relative h-96 bg-gray-200 rounded-lg overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop"
                    alt="Map"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-lg font-semibold">Wild Nature Headquarters</p>
                    <p className="text-sm">123 Adventure St, Nature City, NC 12345</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Global Offices */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Our Offices Worldwide</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {offices.map((office, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all"
                  >
                    <h3 className="text-xl font-bold text-gray-800 mb-4">{office.city}</h3>
                    <div className="space-y-3">
                      <div className="flex items-start">
                        <MapPin className="w-4 h-4 text-yellow-500 mr-2 mt-1 flex-shrink-0" />
                        <p className="text-sm text-gray-600">{office.address}</p>
                      </div>
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 text-yellow-500 mr-2 flex-shrink-0" />
                        <p className="text-sm text-gray-600">{office.phone}</p>
                      </div>
                      <div className="flex items-center">
                        <Mail className="w-4 h-4 text-yellow-500 mr-2 flex-shrink-0" />
                        <p className="text-sm text-gray-600">{office.email}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </PageTransition>
    </>
  );
}
