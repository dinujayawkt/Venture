'use client';

import { useState } from 'react';
import { Search, Menu, X, Instagram, Facebook, Twitter } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group">
            <div className="relative w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
              <svg className="w-8 h-8 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
              </svg>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
          </Link>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 w-96">
            <Search className="text-white mr-2 h-5 w-5" />
            <input
              type="text"
              placeholder="Search destinations..."
              className="bg-transparent text-white placeholder-white/70 outline-none flex-1"
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/" className="text-white hover:text-yellow-300 transition-colors relative group">
              HOME
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/destinations" className="text-white hover:text-yellow-300 transition-colors relative group">
              DESTINATIONS
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/tour-packages" className="text-white hover:text-yellow-300 transition-colors relative group">
              TOUR PACKAGES
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/contact" className="text-white hover:text-yellow-300 transition-colors relative group">
              CONTACT
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <a href="#" className="text-white hover:text-yellow-300 transition-colors relative group">
              SIGN IN
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>

          {/* Social Icons - Hidden on mobile */}
          <div className="hidden lg:flex items-center space-x-4">
            <motion.a
              href="#"
              className="text-white hover:text-yellow-300 transition-all"
              whileHover={{ scale: 1.2, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
            >
              <Instagram className="h-5 w-5" />
            </motion.a>
            <motion.a
              href="#"
              className="text-white hover:text-yellow-300 transition-all"
              whileHover={{ scale: 1.2, rotate: -15 }}
              whileTap={{ scale: 0.9 }}
            >
              <Facebook className="h-5 w-5" />
            </motion.a>
            <motion.a
              href="#"
              className="text-white hover:text-yellow-300 transition-all"
              whileHover={{ scale: 1.2, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
            >
              <Twitter className="h-5 w-5" />
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="lg:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{
            height: isMenuOpen ? 'auto' : 0,
            opacity: isMenuOpen ? 1 : 0
          }}
          transition={{ duration: 0.3 }}
          className="lg:hidden absolute top-full left-0 right-0 bg-black/90 backdrop-blur-md overflow-hidden"
        >
          <div className="px-6 py-4 space-y-4">
            <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
              <Search className="text-white mr-2 h-5 w-5" />
              <input
                type="text"
                placeholder="Search destinations..."
                className="bg-transparent text-white placeholder-white/70 outline-none flex-1"
              />
            </div>
            <motion.div
              initial={false}
              animate={{
                x: isMenuOpen ? 0 : -20,
                opacity: isMenuOpen ? 1 : 0
              }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <Link href="/" className="block text-white hover:text-yellow-300 transition-colors py-2">HOME</Link>
            </motion.div>
            <motion.div
              initial={false}
              animate={{
                x: isMenuOpen ? 0 : -20,
                opacity: isMenuOpen ? 1 : 0
              }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <Link href="/destinations" className="block text-white hover:text-yellow-300 transition-colors py-2">DESTINATIONS</Link>
            </motion.div>
            <motion.div
              initial={false}
              animate={{
                x: isMenuOpen ? 0 : -20,
                opacity: isMenuOpen ? 1 : 0
              }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <Link href="/tour-packages" className="block text-white hover:text-yellow-300 transition-colors py-2">TOUR PACKAGES</Link>
            </motion.div>
            <motion.div
              initial={false}
              animate={{
                x: isMenuOpen ? 0 : -20,
                opacity: isMenuOpen ? 1 : 0
              }}
              transition={{ duration: 0.3, delay: 0.4 }}
            >
              <Link href="/contact" className="block text-white hover:text-yellow-300 transition-colors py-2">CONTACT</Link>
            </motion.div>
            <motion.div
              initial={false}
              animate={{
                x: isMenuOpen ? 0 : -20,
                opacity: isMenuOpen ? 1 : 0
              }}
              transition={{ duration: 0.3, delay: 0.5 }}
            >
              <a href="#" className="block text-white hover:text-yellow-300 transition-colors py-2">SIGN IN</a>
            </motion.div>
            <motion.div
              initial={false}
              animate={{
                x: isMenuOpen ? 0 : -20,
                opacity: isMenuOpen ? 1 : 0
              }}
              transition={{ duration: 0.3, delay: 0.6 }}
              className="flex space-x-4 pt-4"
            >
              <motion.a
                href="#"
                className="text-white hover:text-yellow-300 transition-colors"
                whileHover={{ scale: 1.2, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
              >
                <Instagram className="h-5 w-5" />
              </motion.a>
              <motion.a
                href="#"
                className="text-white hover:text-yellow-300 transition-colors"
                whileHover={{ scale: 1.2, rotate: -15 }}
                whileTap={{ scale: 0.9 }}
              >
                <Facebook className="h-5 w-5" />
              </motion.a>
              <motion.a
                href="#"
                className="text-white hover:text-yellow-300 transition-colors"
                whileHover={{ scale: 1.2, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
              >
                <Twitter className="h-5 w-5" />
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </nav>
  );
}
