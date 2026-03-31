import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Maximize, ShieldCheck } from 'lucide-react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  });

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full group">
      <div className="relative h-56 overflow-hidden">
        <img
          src={property.imageUrl}
          alt={property.title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />

        {/* Status Badge */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`px-3 py-1 text-xs font-bold rounded-md shadow-sm uppercase tracking-wider ${property.status === 'For Sale' ? 'bg-primary-500 text-white' :
            property.status === 'Sold' ? 'bg-red-500 text-white' :
              property.status === 'Ready to Move' ? 'bg-emerald-600 text-white' :
                property.status === 'New Launch' ? 'bg-blue-600 text-white' :
                  'bg-amber-500 text-white'
            }`}>
            {property.status}
          </span>
        </div>

        {/* Verification Badge */}
        <div className="absolute bottom-3 right-3">
          <span className="bg-white/90 backdrop-blur-sm text-primary-800 px-2 py-1 text-xs font-bold rounded flex items-center gap-1 shadow-sm">
            <ShieldCheck size={12} /> Verified
          </span>
        </div>

        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-10">
          <p className="text-white font-bold text-xl">{property.priceDisplay || formatter.format(property.price)}</p>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-slate-800 mb-1 leading-snug hover:text-primary-700 transition-colors">
          <Link to={`/properties/${property.slug}`}>{property.title}</Link>
        </h3>
        <div className="flex items-center text-slate-500 text-sm mb-4">
          <MapPin size={14} className="mr-1 text-primary-500" />
          {property.location}
        </div>

        <div className="flex flex-wrap gap-2 py-3 border-t border-slate-100 mt-auto">
          {property.configurations?.map(config => (
            <span key={config} className="bg-primary-50 text-primary-700 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider border border-primary-100">
              {config}
            </span>
          )) || (
              <span className="text-slate-400 text-xs italic">Specifications available</span>
            )}
        </div>

        <div className="mt-4 pt-3 flex gap-2">
          <Link to={`/properties/${property.slug}`} className="flex-1">
            <button className="w-full py-2.5 rounded-lg border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors text-sm">
              Details
            </button>
          </Link>
          <Link to="/contact" className="flex-1">
            <button className="w-full py-2.5 rounded-lg bg-primary-500 text-white font-semibold hover:bg-primary-600 transition-colors text-sm shadow-sm">
              Enquire
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;