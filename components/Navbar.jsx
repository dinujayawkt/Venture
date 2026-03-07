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
            <Link href="/" className="relative text-white hover:text-yellow-300 transition-colors group">
              HOME
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/destinations" className="relative text-white hover:text-yellow-300 transition-colors group">
              DESTINATIONS
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/tour-packages" className="relative text-white hover:text-yellow-300 transition-colors group">
              TOUR PACKAGES
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/contact" className="relative text-white hover:text-yellow-300 transition-colors group">
              CONTACT
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <a href="#" className="relative text-white hover:text-yellow-300 transition-colors group">
              SIGN IN
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>

          {/* Social Icons - Hidden on mobile */}
          <div className="hidden lg:flex items-center space-x-4">
            <a href="#" className="text-white hover:text-yellow-300 transition-all duration-300 hover:scale-125">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" className="text-white hover:text-yellow-300 transition-all duration-300 hover:scale-125">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" className="text-white hover:text-yellow-300 transition-all duration-300 hover:scale-125">
              <Twitter className="h-5 w-5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-black/90 backdrop-blur-md"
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
              <Link href="/" className="block text-white hover:text-yellow-300 transition-colors">HOME</Link>
              <Link href="/destinations" className="block text-white hover:text-yellow-300 transition-colors">DESTINATIONS</Link>
              <Link href="/tour-packages" className="block text-white hover:text-yellow-300 transition-colors">TOUR PACKAGES</Link>
              <Link href="/contact" className="block text-white hover:text-yellow-300 transition-colors">CONTACT</Link>
              <a href="#" className="block text-white hover:text-yellow-300 transition-colors">SIGN IN</a>
              <div className="flex space-x-4 pt-4">
                <a href="#" className="text-white hover:text-yellow-300 transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="text-white hover:text-yellow-300 transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="text-white hover:text-yellow-300 transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
}
