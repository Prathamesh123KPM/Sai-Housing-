import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO, COMPANY_NAME, RERA_ID, SOCIAL_LINKS } from '../constants';
import { MapPin, Mail, Phone } from 'lucide-react';
import sailogo from '../sailogo.png';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={sailogo} alt="Sai Logo" className="w-16 h-16 object-contain rounded-lg bg-white p-1" />
              <span className="text-2xl font-bold text-white">{COMPANY_NAME}</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Your trusted partner in finding the perfect home in Saphale and Palghar. We build dreams, not just houses.
            </p>
            <div className="flex space-x-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-slate-800 p-2 rounded-full hover:bg-emerald-600 text-white transition-colors"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-emerald-400 transition-colors">Home</Link></li>
              <li><Link to="/properties" className="hover:text-emerald-400 transition-colors">Properties</Link></li>
              <li><Link to="/about" className="hover:text-emerald-400 transition-colors">About Us</Link></li>
              <li><Link to="/team" className="hover:text-emerald-400 transition-colors">Our Team</Link></li>
              <li><Link to="/blog" className="hover:text-emerald-400 transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-emerald-400 transition-colors">Contact</Link></li>
              <li><Link to="/rera" className="hover:text-emerald-400 transition-colors">RERA Compliance</Link></li>
            </ul>
          </div>

          {/* Popular Searches - SEO Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Popular Searches</h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/properties" className="hover:text-emerald-400 transition-colors">1 BHK Flats & Apartments in Tembhode</Link></li>
              <li><Link to="/properties" className="hover:text-emerald-400 transition-colors">1 RK Flats & Apartments in Saphale</Link></li>
              <li><Link to="/properties" className="hover:text-emerald-400 transition-colors">1 BHK Flats & Apartments in Saphale</Link></li>
              <li><Link to="/properties" className="hover:text-emerald-400 transition-colors">2 BHK Flats & Apartments in Tembhode</Link></li>
              <li><Link to="/properties" className="hover:text-emerald-400 transition-colors">1 RK Flats & Apartments in Palghar West</Link></li>
              <li><Link to="/properties" className="hover:text-emerald-400 transition-colors">1 BHK Flats & Apartments in Palghar West</Link></li>
              <li><Link to="/properties" className="hover:text-emerald-400 transition-colors">Flats & Apartments in Tembhode, Palghar</Link></li>
              <li><Link to="/properties" className="hover:text-emerald-400 transition-colors">Flats & Apartments in Saphale, Palghar</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="text-emerald-500 shrink-0 mt-1" size={18} />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-emerald-500 shrink-0" size={18} />
                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-emerald-400">{CONTACT_INFO.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-emerald-500 shrink-0" size={18} />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-emerald-400 break-all">{CONTACT_INFO.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 mt-8 text-center text-sm text-slate-500">
          <p className="mb-2">&copy; {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>
          <p>MahaRERA Registration No: <span className="text-emerald-500 font-mono">{RERA_ID}</span></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;