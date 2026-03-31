import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, CheckCircle, ArrowLeft, Share2, Bed, Bath, Maximize } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import PropertyCard from '../components/PropertyCard';
import { MOCK_PROPERTIES } from '../services/mockData';
import { Property } from '../types';

const PropertyDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [property, setProperty] = useState<Property | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [relatedProperties, setRelatedProperties] = useState<Property[]>([]);

  useEffect(() => {
    // Simulate API fetch using slug
    const found = MOCK_PROPERTIES.find(p => p.slug === slug);

    if (found) {
      setProperty(found);
      setActiveImage(0);
      window.scrollTo(0, 0);

      // Simple recommendation logic: Same location OR same type, excluding current
      let related = MOCK_PROPERTIES.filter(p =>
        p.id !== found.id &&
        (p.location === found.location || p.type === found.type)
      );

      // If we don't have enough matches, just fill with other properties
      if (related.length < 3) {
        const others = MOCK_PROPERTIES.filter(p => p.id !== found.id && !related.includes(p));
        related = [...related, ...others];
      }

      setRelatedProperties(related.slice(0, 3));
    }
  }, [slug]);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-800">Property not found</h2>
          <Link to="/properties" className="text-emerald-600 hover:underline mt-4 block">Back to Properties</Link>
        </div>
      </div>
    );
  }

  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  });

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Breadcrumb & Header */}
      <div className="bg-white shadow-sm py-4 sticky top-[60px] z-30">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link to="/properties" className="flex items-center text-slate-600 hover:text-emerald-600">
            <ArrowLeft size={20} className="mr-2" /> Back to List
          </Link>
          <div className="flex gap-2">
            <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-full" title="Share">
              <Share2 size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">

            {/* Gallery */}
            <div className="bg-white rounded-xl overflow-hidden shadow-sm">
              <div className="h-[400px] md:h-[500px] relative bg-slate-200">
                <img
                  src={property.images[activeImage]}
                  alt={property.title}
                  className="w-full h-full object-cover transition-opacity duration-300"
                />
              </div>
              <div className="p-4 flex gap-2 overflow-x-auto">
                {property.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`w-20 h-20 flex-shrink-0 rounded-md overflow-hidden border-2 ${activeImage === idx ? 'border-emerald-600' : 'border-transparent'}`}
                  >
                    <img src={img} alt={`View ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Details Header */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 mb-2">{property.title}</h1>
                  <div className="flex items-center text-slate-600">
                    <MapPin size={18} className="mr-2 text-emerald-600" />
                    {property.location}
                  </div>
                </div>
                <div className="mt-4 md:mt-0">
                  <p className="text-3xl font-bold text-emerald-700">{property.priceDisplay || formatter.format(property.price)}</p>
                  <p className="text-sm text-slate-500 text-right">{property.status}</p>
                </div>
              </div>

              {/* Available Configurations */}
              <div className="border-t border-b border-slate-100 py-6 my-6">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Available Configurations</h3>
                <div className="flex flex-wrap gap-3">
                  {property.configurations?.map(config => (
                    <div key={config} className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg border border-emerald-100 font-bold">
                      <CheckCircle size={18} />
                      {config}
                    </div>
                  )) || (
                      <p className="text-slate-500 italic">Please contact us for detailed specifications.</p>
                    )}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-bold mb-3 text-slate-800">Description</h3>
                <p className="text-slate-600 leading-relaxed">
                  {property.description}
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4 text-slate-800">Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.amenities.map(item => (
                    <div key={item} className="flex items-center text-slate-700">
                      <CheckCircle size={16} className="text-emerald-500 mr-2" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RERA Info */}
            {property.reraId && (
              <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-emerald-500">
                <h3 className="font-bold text-lg mb-2">RERA Registered Project</h3>
                <p className="text-slate-600 mb-2">Registration Number: <span className="font-mono bg-slate-100 px-2 py-1 rounded">{property.reraId}</span></p>
                <Link to="/rera" className="text-emerald-600 text-sm font-medium hover:underline">View Certificates</Link>
              </div>
            )}
          </div>

          {/* Sidebar Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-28">
              <ContactForm propertyId={property.id} title="Interested? Enquire Now" />

              <div className="mt-6 bg-slate-900 text-white p-6 rounded-xl">
                <h4 className="font-bold text-lg mb-2">Need Help?</h4>
                <p className="text-slate-400 text-sm mb-4">Call our experts for a free site visit and consultation.</p>
                <a href="tel:+919876543210" className="flex items-center justify-center w-full py-3 bg-emerald-600 rounded-md font-bold hover:bg-emerald-700 transition-colors">
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Related Properties Section */}
        {relatedProperties.length > 0 && (
          <div className="mt-16 pt-12 border-t border-slate-200">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-slate-900">Similar Properties You May Like</h2>
              <Link to="/properties" className="text-emerald-600 font-semibold hover:underline hidden md:block">
                View All Properties
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProperties.map(p => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
            <div className="mt-8 text-center md:hidden">
              <Link to="/properties" className="text-emerald-600 font-semibold hover:underline">
                View All Properties
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyDetail;