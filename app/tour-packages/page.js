'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import PageTransition from '@/components/PageTransition';

export default function TourPackages() {
  const packages = [
    {
      id: 1,
      name: "Mountain Adventure",
      duration: "7 Days",
      price: "$1,299",
      originalPrice: "$1,599",
      description: "Experience the thrill of mountain climbing, hiking through pristine trails, and camping under the stars. Perfect for adventure seekers.",
      image: "https://images.unsplash.com/photo-1464822759844-d150baec0494?w=600&h=400&fit=crop",
      includes: ["Accommodation", "Meals", "Guide", "Equipment", "Transport"],
      difficulty: "Moderate",
      groupSize: "Max 12 people",
      discount: 20
    },
    {
      id: 2,
      name: "Beach Paradise",
      duration: "5 Days",
      price: "$999",
      originalPrice: "$1,299",
      description: "Relax on pristine beaches, enjoy water sports, and experience tropical paradise. Ideal for couples and families.",
      image: "https://images.unsplash.com/photo-1507525428034-b723a9ce6890?w=600&h=400&fit=crop",
      includes: ["Resort Stay", "All Meals", "Water Sports", "Airport Transfer"],
      difficulty: "Easy",
      groupSize: "Max 20 people",
      discount: 25
    },
    {
      id: 3,
      name: "Wildlife Safari",
      duration: "10 Days",
      price: "$2,499",
      originalPrice: "$2,999",
      description: "Get up close with exotic animals in their natural habitat. Experience game drives, bush walks, and luxury lodge stays.",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&h=400&fit=crop",
      includes: ["Lodge Accommodation", "All Meals", "Game Drives", "Park Fees", "Guide"],
      difficulty: "Easy",
      groupSize: "Max 8 people",
      discount: 17
    },
    {
      id: 4,
      name: "Cultural Heritage",
      duration: "8 Days",
      price: "$1,799",
      originalPrice: "$2,199",
      description: "Explore ancient temples, historical sites, and immerse yourself in local traditions and cuisine.",
      image: "https://images.unsplash.com/photo-1528164344705-47542687000d?w=600&h=400&fit=crop",
      includes: ["Hotel Stay", "Breakfast", "Guided Tours", "Entry Fees", "Transport"],
      difficulty: "Easy",
      groupSize: "Max 15 people",
      discount: 18
    },
    {
      id: 5,
      name: "Island Hopping",
      duration: "12 Days",
      price: "$3,299",
      originalPrice: "$3,999",
      description: "Discover multiple tropical islands, each with unique culture, beaches, and activities. The ultimate island adventure.",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&h=400&fit=crop",
      includes: ["Island Resorts", "All Meals", "Boat Transfers", "Activities", "Guide"],
      difficulty: "Moderate",
      groupSize: "Max 16 people",
      discount: 18
    },
    {
      id: 6,
      name: "Desert Explorer",
      duration: "6 Days",
      price: "$1,499",
      originalPrice: "$1,899",
      description: "Experience the magic of the desert with camel treks, stargazing, and traditional Bedouin camps.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
      includes: ["Desert Camp", "All Meals", "Camel Trek", "Stargazing", "Transport"],
      difficulty: "Moderate",
      groupSize: "Max 10 people",
      discount: 21
    }
  ];

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Moderate': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <PageTransition>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {/* Page Header */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-20">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl font-bold mb-4">Tour Packages</h1>
            <p className="text-xl max-w-2xl mx-auto">
              Choose from our carefully curated tour packages for the perfect vacation experience
            </p>
          </div>
        </div>

        {/* Filter Section */}
        <div className="container mx-auto px-6 py-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex flex-wrap gap-4 items-center justify-between">
              <div className="flex flex-wrap gap-2">
                <button className="px-4 py-2 bg-yellow-400 text-black rounded-lg font-semibold">All Packages</button>
                <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">Adventure</button>
                <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">Beach</button>
                <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">Cultural</button>
                <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">Wildlife</button>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-gray-600">Sort by:</span>
                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-yellow-400">
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Duration</option>
                  <option>Popular</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Packages Grid */}
        <div className="container mx-auto px-6 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((tourPackage) => (
              <div key={tourPackage.id} className="bg-white rounded-lg shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={tourPackage.image}
                    alt={tourPackage.name}
                    className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full font-semibold">
                    {tourPackage.discount}% OFF
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-sm font-semibold text-gray-800">{tourPackage.duration}</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-2xl font-bold text-gray-800">{tourPackage.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(tourPackage.difficulty)}`}>
                      {tourPackage.difficulty}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{tourPackage.description}</p>
                  
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="text-3xl font-bold text-yellow-500">{tourPackage.price}</span>
                        <span className="text-gray-500 line-through ml-2">{tourPackage.originalPrice}</span>
                      </div>
                      <span className="text-gray-500 text-sm">per person</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">Includes:</p>
                    <div className="flex flex-wrap gap-1">
                      {tourPackage.includes.slice(0, 3).map((item, index) => (
                        <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {item}
                        </span>
                      ))}
                      {tourPackage.includes.length > 3 && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          +{tourPackage.includes.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mb-4 text-sm text-gray-600">
                    <span className="font-semibold">Group Size:</span> {tourPackage.groupSize}
                  </div>

                  <Link 
                    href={`/tour-packages/${tourPackage.id}`}
                    className="block w-full bg-yellow-400 text-black font-semibold py-3 rounded-lg hover:bg-yellow-500 transition-colors text-center"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </PageTransition>
  );
}
