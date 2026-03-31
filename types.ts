export interface Property {
  id: string;
  slug: string;
  title: string;
  price: number;
  location: string;
  type: 'Apartment' | 'Villa' | 'Plot' | 'Commercial';
  bedrooms?: number;
  bathrooms?: number;
  areaSqFt?: number;
  imageUrl: string;
  images: string[];
  description: string;
  amenities: string[];
  featured?: boolean;
  status: 'For Sale' | 'Sold' | 'Under Construction' | 'Ready to Move' | 'New Launch';
  reraId?: string;
  configurations?: string[];
  priceDisplay?: string;
}

export interface Lead {
  name: string;
  email: string;
  phone: string;
  message: string;
  propertyId?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  bio?: string;
  contact?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  location?: string;
}