'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeaturedDestinations from '@/components/FeaturedDestinations';
import TourPackages from '@/components/TourPackages';
import Testimonials from '@/components/Testimonials';
import CallToAction from '@/components/CallToAction';
import PageTransition from '@/components/PageTransition';

export default function Home() {
  return (
    <>
      <Navbar />
      <PageTransition>
        <Hero />
        <FeaturedDestinations />
        <TourPackages />
        <Testimonials />
        <CallToAction />
      </PageTransition>
    </>
  );
}
