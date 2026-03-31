import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, Calendar } from 'lucide-react';
import { CONTACT_INFO, COMPANY_NAME, RERA_ID } from '../constants';
import sailogo from '../sailogo.png';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Properties', path: '/properties' },
    { name: 'About Us', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-lg border-b border-slate-100">
      {/* Top Bar - Broker Style */}
      <div className="hidden md:block bg-primary-900 text-slate-300 text-xs py-2">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-1">
              <span className="text-accent-500">✔</span> RERA Registered: {RERA_ID}
            </span>
            <span className="flex items-center gap-1">
              <span className="text-accent-500">✔</span> Authorized Channel Partner
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors">
              {CONTACT_INFO.email}
            </a>
          </div>
        </div>
      </div>

      <nav className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img src={sailogo} alt="Sai Logo" className="w-20 h-20 object-contain" />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-slate-900 leading-none tracking-tight">{COMPANY_NAME}</span>
              <span className="text-[10px] text-slate-500 uppercase tracking-widest font-medium">Marketing By Sai Housing</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${isActive(link.path)
                  ? 'text-primary-700 bg-primary-50'
                  : 'text-slate-600 hover:text-primary-600 hover:bg-slate-50'
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 text-primary-700 bg-primary-50 hover:bg-primary-100 rounded-lg font-medium transition-colors border border-primary-100"
            >
              <MessageCircle size={18} />
              <span>WhatsApp</span>
            </a>
            <Link to="/contact">
              <button className="flex items-center gap-2 bg-primary-500 text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-primary-600 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                <Calendar size={16} />
                Book Site Visit
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className="p-2 text-slate-600 bg-slate-100 rounded-full"
            >
              <Phone size={20} />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-700 hover:text-primary-600 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-slate-100 pt-4 animate-in slide-in-from-top-2">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-lg text-base font-medium ${isActive(link.path)
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-primary-600'
                    }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 mt-4 border-t border-slate-100 px-4 flex flex-col gap-3">
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-primary-50 text-primary-700 rounded-lg font-bold"
                >
                  <MessageCircle size={18} /> Chat on WhatsApp
                </a>
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-primary-500 text-white rounded-lg font-bold"
                >
                  <Calendar size={18} /> Book Site Visit
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;