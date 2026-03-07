import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageTransition from '@/components/PageTransition';

// Mock data - in a real app, this would come from a database or API
const tourPackages = {
  1: {
    id: 1,
    name: "Mountain Adventure",
    duration: "7 Days",
    price: "$1,299",
    originalPrice: "$1,599",
    description: "Experience the thrill of mountain climbing, hiking through pristine trails, and camping under the stars. Perfect for adventure seekers who want to challenge themselves and witness breathtaking mountain scenery.",
    fullDescription: "Embark on an unforgettable mountain adventure that will test your limits and reward you with spectacular views. This comprehensive 7-day journey takes you through some of the most stunning mountain landscapes in the world. You'll trek through alpine meadows, cross crystal-clear streams, and summit peaks that offer panoramic views of the surrounding wilderness. Our experienced guides will ensure your safety while sharing their knowledge of the local flora, fauna, and geology. Each night, you'll camp under the stars in carefully selected locations that offer both comfort and incredible views. This package includes all necessary equipment, meals prepared by our camp chef, and transportation to and from the trailhead.",
    image: "https://images.unsplash.com/photo-1464822759844-d150baec0494?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1464822759844-d150baec0494?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1540206395-68808572332f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&h=600&fit=crop"
    ],
    includes: ["Accommodation", "All Meals", "Professional Guide", "Camping Equipment", "Transport", "Insurance"],
    excludes: ["Personal Expenses", "Alcoholic Beverages", "Tips", "Travel to Starting Point"],
    highlights: ["Summit Mountain Peak", "Alpine Lake Swimming", "Wildlife Photography", "Stargazing Sessions", "Campfire Stories"],
    itinerary: [
      "Day 1: Arrival and orientation, equipment check",
      "Day 2: Base camp setup and acclimatization hike",
      "Day 3: Summit attempt - main peak",
      "Day 4: Alpine meadow exploration",
      "Day 5: Lake district trekking and swimming",
      "Day 6: Wildlife photography day",
      "Day 7: Descent and departure"
    ],
    difficulty: "Moderate",
    groupSize: "Max 12 people",
    bestTime: "June to September",
    meetingPoint: "Mountain Base Camp Lodge",
    discount: 20
  },
  2: {
    id: 2,
    name: "Beach Paradise",
    duration: "5 Days",
    price: "$999",
    originalPrice: "$1,299",
    description: "Relax on pristine beaches, enjoy water sports, and experience tropical paradise. Ideal for couples and families.",
    fullDescription: "Indulge in the ultimate beach paradise experience where crystal-clear waters meet pristine white sands. This 5-day tropical getaway is designed for pure relaxation and enjoyment. Stay in luxurious beachfront accommodations, enjoy world-class dining, and participate in a variety of water sports and activities. Whether you prefer lounging by the pool with a cocktail, exploring coral reefs while snorkeling, or trying your hand at paddleboarding, this package has something for everyone. Our all-inclusive approach means you can leave your worries behind and simply enjoy the paradise around you.",
    image: "https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1514282401047-d79a71e5e3a1?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=600&fit=crop"
    ],
    includes: ["Resort Stay", "All Meals", "Water Sports", "Airport Transfer", "Spa Access"],
    excludes: ["Personal Expenses", "Premium Alcohol", "Spa Treatments", "Excursions"],
    highlights: ["Sunset Beach Walks", "Snorkeling Adventure", "Island Hopping", "Beach BBQ", "Spa Treatment"],
    itinerary: [
      "Day 1: Airport transfer, resort check-in, welcome dinner",
      "Day 2: Beach relaxation, water sports introduction",
      "Day 3: Island hopping excursion",
      "Day 4: Spa day and sunset cruise",
      "Day 5: Beach BBQ and departure"
    ],
    difficulty: "Easy",
    groupSize: "Max 20 people",
    bestTime: "November to April",
    meetingPoint: "Resort Lobby",
    discount: 25
  }
};

export default function TourPackageDetails({ params }) {
  const tourPackage = tourPackages[params.id];

  if (!tourPackage) {
    notFound();
  }

  return (
    <PageTransition>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section with Image */}
        <div className="relative h-96">
          <img
            src={tourPackage.image}
            alt={tourPackage.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <div className="container mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{tourPackage.name}</h1>
              <div className="flex flex-wrap gap-4 items-center">
                <span className="bg-yellow-400 text-black px-4 py-2 rounded-full font-semibold">
                  {tourPackage.duration}
                </span>
                <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  {tourPackage.difficulty}
                </span>
                <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  {tourPackage.groupSize}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <div className="bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">About This Tour</h2>
                <p className="text-gray-600 leading-relaxed mb-4">{tourPackage.fullDescription}</p>
              </div>

              {/* Gallery */}
              <div className="bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Gallery</h2>
                <div className="grid grid-cols-2 gap-4">
                  {tourPackage.gallery.map((image, index) => (
                    <div key={index} className="relative overflow-hidden rounded-lg">
                      <img
                        src={image}
                        alt={`${tourPackage.name} ${index + 1}`}
                        className="w-full h-48 object-cover hover:scale-110 transition-transform duration-500 cursor-pointer"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Itinerary */}
              <div className="bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Itinerary</h2>
                <div className="space-y-4">
                  {tourPackage.itinerary.map((day, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="bg-yellow-400 text-black w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                        {index + 1}
                      </div>
                      <p className="text-gray-600">{day}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* What's Included/Excluded */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-lg shadow-md">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">What's Included</h3>
                  <ul className="space-y-2">
                    {tourPackage.includes.map((item, index) => (
                      <li key={index} className="flex items-center text-gray-600">
                        <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-md">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">What's Not Included</h3>
                  <ul className="space-y-2">
                    {tourPackage.excludes.map((item, index) => (
                      <li key={index} className="flex items-center text-gray-600">
                        <svg className="w-5 h-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Booking Card */}
              <div className="bg-white p-6 rounded-lg shadow-lg sticky top-6">
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center mb-2">
                    <span className="text-4xl font-bold text-yellow-500">{tourPackage.price}</span>
                    <span className="text-gray-500 line-through ml-2">{tourPackage.originalPrice}</span>
                  </div>
                  <span className="text-gray-500">per person</span>
                  <div className="bg-red-500 text-white px-3 py-1 rounded-full inline-block mt-2">
                    {tourPackage.discount}% OFF
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-semibold">{tourPackage.duration}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Difficulty:</span>
                    <span className="font-semibold">{tourPackage.difficulty}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Group Size:</span>
                    <span className="font-semibold">{tourPackage.groupSize}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Best Time:</span>
                    <span className="font-semibold">{tourPackage.bestTime}</span>
                  </div>
                </div>

                <button className="w-full bg-yellow-400 text-black font-bold py-3 rounded-lg hover:bg-yellow-500 transition-colors mb-3">
                  Book Now
                </button>
                <button className="w-full border-2 border-gray-300 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-100 transition-colors">
                  Save to Wishlist
                </button>
              </div>

              {/* Highlights */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Tour Highlights</h3>
                <ul className="space-y-2">
                  {tourPackage.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <svg className="w-5 h-5 text-yellow-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                      </svg>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Meeting Point */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Meeting Point</h3>
                <p className="text-gray-600">{tourPackage.meetingPoint}</p>
                <div className="mt-4 bg-gray-100 rounded-lg h-32 flex items-center justify-center">
                  <span className="text-gray-500">Map View</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </PageTransition>
  );
}
