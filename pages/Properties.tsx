import React from 'react';
import { Link } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { MOCK_PROPERTIES } from '../services/mockData';
import { HelpCircle, TrendingUp, MapPin } from 'lucide-react';

const Properties: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 pt-12 pb-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
           <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Exclusive Listings</h1>
           <p className="text-slate-600 max-w-2xl mx-auto text-lg">
             Explore our handpicked selection of premium residential and commercial properties in Saphale and Palghar.
           </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {MOCK_PROPERTIES.map(p => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>

        {/* NEW: "Can't find?" CTA */}
        <div className="bg-slate-900 rounded-2xl p-8 md:p-12 text-center mb-20 shadow-lg">
          <HelpCircle className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4">Can't find what you are looking for?</h2>
          <p className="text-slate-300 max-w-2xl mx-auto mb-8">
            We have many off-market listings and upcoming projects that are not yet listed here. 
            Tell us your requirements, and we will find the perfect match for you.
          </p>
          <Link to="/contact">
            <button className="bg-emerald-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-emerald-500 transition-colors">
              Post Your Requirement
            </button>
          </Link>
        </div>

        {/* NEW: Investment Guide (SEO Text) */}
        <div className="bg-white rounded-xl p-8 border border-slate-200">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="text-emerald-600" />
            <h2 className="text-2xl font-bold text-slate-900">Why Invest in Saphale & Palghar?</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-600 leading-relaxed">
            <div>
              <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2"><MapPin size={18} /> Strategic Location</h3>
              <p className="mb-4">
                Saphale is strategically located on the Western Railway Line, acting as a green lung between the busy suburbs of Virar and the industrial hub of Palghar. Its proximity to the upcoming Bullet Train station at Boisar and the Vadhavan Port makes it a hotspot for future appreciation.
              </p>
              <h3 className="font-bold text-slate-800 mb-2">Affordable Luxury</h3>
              <p>
                Compared to Mumbai and Virar, property rates in Saphale are significantly lower, allowing you to buy larger homes with better amenities. It is the perfect entry point for first-time investors looking for high rental yields and capital growth.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-slate-800 mb-2">Infrastructure Boom</h3>
              <p className="mb-4">
                The region is witnessing a massive infrastructure overhaul with wider roads, improved water supply, and better electricity distribution. The quadrupling of the railway lines has already increased train frequency, making daily commute easier.
              </p>
              <h3 className="font-bold text-slate-800 mb-2">Quality of Life</h3>
              <p>
                Escape the concrete jungle. Saphale offers a pollution-free environment with scenic hills, the Dandekar Wadi dam, and proximity to Kelva Beach. It is an ideal location for second homes and retirement villas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Properties;