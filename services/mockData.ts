import { Property, TeamMember, Testimonial } from '../types';
import { RERA_ID } from '../constants';
import ram from "../ram.jpg"
import palacia from "../palaciaa.jpg"
import niraml from "../nirmals.jpg"
import vinay from "../vinay.png"
import mahavir from "../maha.png"
import mahavir0 from "../mahavir0.jpeg"
import mahavir1 from "../mahavir1.jpeg"
import mahavir2 from "../mahavir2.jpeg"
import mahavir3 from "../mahavir3.jpeg"
import mahavir4 from "../mahavir4.jpeg"
import mahavir5 from "../mahavir5.jpeg"
import mahavirbuilding from "../mahavirbuilding.jpeg"
import mahavirgarden from "../mahavirgarden.jpeg"
import mahaviroutdoor from "../mahaviroutdoor.jpeg"
import vinay1 from "../vinay1.jpeg"
import vinay2 from "../vinay2.jpeg"
import vinay4 from "../vinay4.jpeg"
import vinayy from "../vinayy.jpeg"

import nir1 from "../nir1.png"
import nir2 from "../nir2.png"
import nir3 from "../nir3.png"
import nir4 from "../nir4.png"
import nir5 from "../nir5.png"

import shree1 from "../shree (1).png"
import shree2 from "../shree (2).png"
import shree3 from "../shree (3).png"
import shree4 from "../shree (4).png"
import shree5 from "../shree (5).png"

import pal from "../pal (1).jpg"
import pal1 from "../pal (2).jpg"
import pal2 from "../pal (3).jpg"
import pal3 from "../pal (4).jpg"
import pal4 from "../pal (5).jpg"
import pal5 from "../pal (6).jpg"


export const MOCK_PROPERTIES: Property[] = [
    {
        id: '1',
        slug: 'shreeram-complex-saphale',
        title: ' Shreeram Complex G+7 Saphale',
        price: 1750000,
        location: 'Saphale West',
        type: 'Apartment',
        imageUrl: ram,
        images: [ram, shree1, shree2, shree3, shree4, shree5],
        description: 'Big Residential Complex in Safale with Phase 1 successfully completed. Spacious 1RK and 1BHK master bedroom flats with balcony, offering good carpet area and a well-planned layout for comfortable living. The project has OC in process and ready possession is available. Located in a peaceful and developing area, it is ideal for both living and investment. Price range starts from ₹13L to ₹17.50L.',
        amenities: [
            'Cricket Turf', 'Gym', 'Fully Furnished', 'Branded Lift',
            'Garden', 'Jogging Track', 'Nearby Hospital', 'Nearby ICSE School',
            '15min Walkable Station', 'CCTV', 'Landscape Garden', 'Nearby Virar Saphale Jetty', 'Nearby Resorts'
        ],
        featured: true,
        status: 'Ready to Move',
        reraId: RERA_ID,
        configurations: ['1RK', '1BHK'],
        priceDisplay: '₹13L* to ₹17.50L*'
    },

    {
        id: '4',
        slug: 'palacia-naigaon',
        title: 'Palacia G+15 Naigaon',
        price: 3560000,
        priceDisplay: '₹35.60L All inclusive',
        location: 'Naigaon',
        type: 'Apartment',
        imageUrl: palacia,
        images: [palacia, pal, pal1, pal2, pal3, pal4, pal5],
        description: 'Palacia G+15 Premium Residential Tower offering 1BHK flats with Master Bedroom and Balcony. All-inclusive price starting from ₹35.60 Lakhs with Free Stamp Duty, Free Registration and 1 Year Society Maintenance Free. The project features Modular Kitchen, Garden Area, Senior Citizen Zone and a Luxurious Premium Lobby for a comfortable lifestyle. Equipped with 2 Branded Lifts for convenience. MAHA RERA No.: P99000047519. Located near Reliance Fresh, 7 Square Academy, Link Road, and Juchadra Station for excellent connectivity.',
        amenities: [
            'Modular Kitchen', 'Garden', 'Senior Citizen Area',
            'Luxurious Premium Lobby', '2 Branded Lifts', 'Fire Safety',
            'Clubhouse', 'Swimming Pool', 'Gym'
        ],
        featured: true,
        status: 'New Launch',
        reraId: 'P99000047519',
        configurations: ['1BHK', 'Master Bed']
    },
    {
        id: '6',
        slug: 'palacia-premier-elegence-naigaon',
        title: 'Palacia Premier Elegence G+16 Naigaon',
        price: 3560000,
        priceDisplay: '₹35.60 - ₹49.99L* All inclusive',
        location: 'Naigaon',
        type: 'Apartment',
        imageUrl: palacia,
        images: [palacia, pal, pal1, pal2, pal3, pal4, pal5],
        description: 'Palacia premier elegence g+16 Premium Residential Tower in Naigaon offering 1BHK flats with Master Bedroom and Balcony. All-inclusive price starting from ₹35.60 Lakhs to ₹49.99 Lakhs with Free Stamp Duty, Free Registration and 1 Year Society Maintenance Free. The project features Modular kitchen, Garden area, senior citizen area and a Luxurious Premium Lobby for an elegant lifestyle. Equipped with 2 branded lifts for convenience. MAHA RERA No.: P99000033860. Located near Reliance Fresh, 7 Square academy, link road, and juchadra station for better connectivity. Contact: 8080401604.',
        amenities: [
            'Modular kitchen', 'Garden', 'Senior citizen area',
            'Luxurious Premium Lobby', '2 branded lifts', 'Fire Safety',
            'Clubhouse', 'Swimming Pool', 'Gym'
        ],
        featured: true,
        status: 'New Launch',
        reraId: 'P99000033860',
        configurations: ['1BHK', 'Master Bed']
    },
    {
        id: '5',
        slug: 'nirmal-sankul-tembhode-palghar',
        title: 'Nirmal Sankul G+7 Tembhode',
        price: 1650000,
        priceDisplay: '1RK from ₹16.50L* and 1BHK from ₹18.80L*',
        location: 'Tembhode, Palghar',
        type: 'Apartment',
        imageUrl: niraml,
        images: [niraml, nir1, nir2, nir3, nir4, nir5],
        description: 'Nirmal Sankul G+7 Residential Project in Tembhode offering 1RK from ₹16.50L* and 1BHK from ₹18.80L*. The project features Landscape Garden, CCTV Security, Badminton Court, Gym and Kids Play Area for a comfortable lifestyle. Ready to Possession flats with Vastu-compliant layouts. Located near schools, temple, hospital, post office, collector office, college and petrol pump with CNG. 15 minutes walkable distance to railway station and nearby beach with International School close by. MAHA RERA No.: P99000047037. Contact: +91 8080401604 | +91 8888499281.',
        amenities: [
            'Landscape Garden', 'CCTV Security', 'Badminton Court', 'Gym',
            'Kids Play Area', 'PMAY', 'Ready to Possession', 'Vastu-compliant',
            'Water Supply', 'Security', 'Community Hall'
        ],
        featured: true,
        status: 'Ready to Move',
        reraId: 'P99000047037',
        configurations: ['1RK', '1BHK']
    },
    {
        id: '2',
        slug: 'mahavir-garden-tembhode-palghar',
        title: 'Mahavir Garden G+4 Tembhode',
        price: 1340000,
        priceDisplay: '₹13.40L to ₹18.60L',
        location: 'Tembhode, Palghar',
        type: 'Apartment',
        imageUrl: mahavirbuilding,
        images: [
            mahavirbuilding, mahavirgarden, mahaviroutdoor,
            mahavir0, mahavir1, mahavir2, mahavir3, mahavir4, mahavir5
        ],
        description: 'Mahavir Garden G+4 Residential Project in Tembhode offering 1RK (₹13.40L) with Balcony and 1BHK (₹18.60L) with Balcony & Dry Balcony. The project has OC Received and Ready to Move In. Equipped with Branded Lift, Landscape Garden, and CCTV Security for comfortable living. Flats include Modular Kitchen, Aqua Geyser, Exhaust Fan and Curtains. Municipality Water Supply Available with Shops in the Building for daily convenience.',
        amenities: [
            'OC Received', 'Branded Lift', 'Landscape Garden', 'CCTV',
            'Modular Kitchen', 'Aqua Geyser', 'Exhaust Fan', 'Curtains',
            'Municipality Water', 'Shops Available', 'Gym', 'Clubhouse'
        ],
        featured: true,
        status: 'Ready to Move',
        reraId: RERA_ID,
        configurations: ['1RK', '1BHK']
    },
    {
        id: '3',
        slug: 'vinay-garden-saphale-west',
        title: 'Vinay Garden Saphale ',
        price: 1650000,
        location: 'Saphale West',
        type: 'Apartment',
        imageUrl: vinay4,
        images: [vinay, vinayy, vinay1, vinay2, vinay4],
        description: 'Premium 1BHK flats in Vinay Garden, Saphale West. Excellent connectivity and quality construction.',
        amenities: ['Water Connection', 'Electricity', 'Security', 'Garden'],
        featured: true,
        status: 'For Sale',
        reraId: RERA_ID,
        configurations: ['1BHK', '2BHK'],
        priceDisplay: '₹19.99L* to ₹32L*'

    },
];

export const MOCK_TEAM: TeamMember[] = [
    {
        id: '1',
        name: 'Mitesh Shah',
        role: 'Founder',
        imageUrl: 'https://picsum.photos/seed/mitesh/200/200',
        bio: 'With over 15 years of experience in real estate, Mitesh is the visionary behind Sai Housing, dedicated to providing affordable luxury.'
    },
    {
        id: '2',
        name: 'Rahul Patil',
        role: 'Sales Manager',
        imageUrl: 'https://picsum.photos/seed/rahul/200/200',
        bio: 'Rahul ensures every client finds their perfect home with a smile.'
    },
    {
        id: '3',
        name: 'Sneha Gupta',
        role: 'Legal Advisor',
        imageUrl: 'https://picsum.photos/seed/sneha/200/200',
        bio: 'Expert in property law and RERA compliance to ensure your investment is safe.'
    }
];

export const MOCK_TESTIMONIALS: Testimonial[] = [
    {
        id: '1',
        name: 'Amit Deshmukh',
        rating: 5,
        comment: 'Sai Housing helped me find my dream flat in Saphale within my budget. The process was transparent and smooth.',
        location: 'Mumbai'
    },
    {
        id: '2',
        name: 'Priya Sharma',
        rating: 4,
        comment: 'Professional team and great after-sales support. Highly recommended for first-time homebuyers.',
        location: 'Virar'
    },
    {
        id: '3',
        name: 'Vikram Singh',
        rating: 5,
        comment: 'Trustworthy builders. They delivered the project on time as promised.',
        location: 'Palghar'
    }
];