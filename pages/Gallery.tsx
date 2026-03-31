import React from 'react';
import { PlayCircle } from 'lucide-react';
import ram from "../ram.jpg"
import palacia from "../palaciaa.jpg"
import nirmals from "../nirmals.jpg"
import vinay from "../vinay.png"
import mahavirbuilding from "../mahavirbuilding.jpeg"
import mahavirgarden from "../mahavirgarden.jpeg"
import mahaviroutdoor from "../mahaviroutdoor.jpeg"
import mahavir0 from "../mahavir0.jpeg"
import mahavir1 from "../mahavir1.jpeg"
import mahavir2 from "../mahavir2.jpeg"
import mahavir3 from "../mahavir3.jpeg"
import mahavir4 from "../mahavir4.jpeg"
import mahavir5 from "../mahavir5.jpeg"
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

const Gallery: React.FC = () => {
  // Generate gallery images from all project sites
  const images = [
    { id: 1, url: ram, caption: 'Shreeram Complex - Exterior' },
    { id: 2, url: shree1, caption: 'Shreeram Complex - View 1' },
    { id: 3, url: shree2, caption: 'Shreeram Complex - View 2' },
    { id: 4, url: shree3, caption: 'Shreeram Complex - Layout' },
    { id: 5, url: shree4, caption: 'Shreeram Complex - Phase 1' },
    { id: 6, url: shree5, caption: 'Shreeram Complex - Amenities' },
    { id: 7, url: palacia, caption: 'Palacia G+15 - Entrance' },
    { id: 8, url: pal, caption: 'Palacia G+15 - Tower View' },
    { id: 9, url: pal1, caption: 'Palacia G+15 - Lobby' },
    { id: 10, url: pal2, caption: 'Palacia G+15 - Garden' },
    { id: 11, url: pal3, caption: 'Palacia G+15 - Sample Flat' },
    { id: 12, url: pal4, caption: 'Palacia G+15 - Balcony View' },
    { id: 13, url: pal5, caption: 'Palacia G+15 - Evening View' },
    { id: 14, url: nirmals, caption: 'Nirmal Sankul - Main Entry' },
    { id: 15, url: nir1, caption: 'Nirmal Sankul - Building View' },
    { id: 16, url: nir2, caption: 'Nirmal Sankul - Garden Area' },
    { id: 17, url: nir3, caption: 'Nirmal Sankul - Play Area' },
    { id: 18, url: nir4, caption: 'Nirmal Sankul - Gym' },
    { id: 19, url: nir5, caption: 'Nirmal Sankul - Interior' },
    { id: 20, url: mahavirbuilding, caption: 'Mahavir Garden - Building' },
    { id: 21, url: mahavirgarden, caption: 'Mahavir Garden - Landscape' },
    { id: 22, url: mahaviroutdoor, caption: 'Mahavir Garden - Exterior' },
    { id: 23, url: mahavir0, caption: 'Mahavir Garden - Site 0' },
    { id: 24, url: mahavir1, caption: 'Mahavir Garden - Site 1' },
    { id: 25, url: mahavir2, caption: 'Mahavir Garden - Site 2' },
    { id: 26, url: mahavir3, caption: 'Mahavir Garden - Site 3' },
    { id: 27, url: mahavir4, caption: 'Mahavir Garden - Site 4' },
    { id: 28, url: mahavir5, caption: 'Mahavir Garden - Site 5' },
    { id: 29, url: vinay, caption: 'Vinay Garden - Main View' },
    { id: 30, url: vinayy, caption: 'Vinay Garden - Entrance' },
    { id: 31, url: vinay1, caption: 'Vinay Garden - Site 1' },
    { id: 32, url: vinay2, caption: 'Vinay Garden - Site 2' },
    { id: 33, url: vinay4, caption: 'Vinay Garden - Site 4' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-slate-900 mb-4 text-center">Project Gallery</h1>
        <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
          Take a visual tour of our completed buildings, ongoing sites, and sample flats.
        </p>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {images.map((img) => (
            <div key={img.id} className="group relative overflow-hidden rounded-lg aspect-video cursor-pointer shadow-md">
              <img
                src={img.url}
                alt={img.caption}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <p className="text-white font-bold text-lg">{img.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;