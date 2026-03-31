
import React from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, ShieldCheck, Home as HomeIcon, Users, Phone, FileText, Banknote, Map, CheckCircle2, Train, Trees, TrendingUp, ClipboardCheck, Key, Landmark } from 'lucide-react';
import Button from '../components/Button';
import PropertyCard from '../components/PropertyCard';
import ContactForm from '../components/ContactForm';
import { MOCK_PROPERTIES, MOCK_TESTIMONIALS } from '../services/mockData';
// Import CONTACT_INFO to resolve the reference error in the CTA section
import { CONTACT_INFO } from '../constants';

const Home: React.FC = () => {
  const featuredProperties = MOCK_PROPERTIES.filter(p => p.featured).slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Broker Style Hero Section */}
      <section className="relative min-h-[600px] flex items-center pt-20 pb-20 md:pt-0 md:pb-0">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Modern Real Estate"
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay using new primary color */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/95 via-primary-900/80 to-primary-900/40"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">

            {/* Left Content */}
            <div className="lg:w-3/5 text-white">
              <div className="inline-block px-3 py-1 bg-primary-500/20 border border-primary-400/30 rounded-full text-primary-200 text-sm font-semibold mb-6 backdrop-blur-sm">
                Authorized Channel Partner
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Unlock the Best <span className="text-primary-300">Real Estate Deals</span> From Naigaon to Boisar
              </h1>
              <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-xl leading-relaxed">
                We bridge the gap between you and your dream home. Get verified properties, best market rates, and seamless documentation support.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/properties">
                  <Button size="lg" className="bg-primary-500 hover:bg-primary-600 text-white border-0 shadow-lg shadow-primary-900/20">
                    <Search size={20} className="mr-2" /> Explore Properties
                  </Button>
                </Link>
                <a href="#services">
                  <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary-900">
                    Our Services
                  </Button>
                </a>
              </div>

              {/* Quick Trust Stats */}
              <div className="mt-12 flex gap-8 border-t border-white/10 pt-8">
                <div>
                  <p className="text-3xl font-bold text-white">15+</p>
                  <p className="text-sm text-slate-400">Years Experience</p>
                </div>
                <div className="w-px bg-white/10 h-10 self-center"></div>
                <div>
                  <p className="text-3xl font-bold text-white">500+</p>
                  <p className="text-sm text-slate-400">Keys Handed Over</p>
                </div>
                <div className="w-px bg-white/10 h-10 self-center"></div>
                <div>
                  <p className="text-3xl font-bold text-white">100%</p>
                  <p className="text-sm text-slate-400">RERA Compliant</p>
                </div>
              </div>
            </div>

            {/* Right Lead Capture Form */}
            <div className="lg:w-2/5 w-full">
              <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-primary-100 transform transition-transform hover:scale-[1.01] duration-300">
                <div className="bg-primary-700 p-4 text-center">
                  <h3 className="text-white font-bold text-xl">Get a Free Consultation</h3>
                  <p className="text-primary-100 text-sm">Expert advice on property investment</p>
                </div>
                <div className="p-6">
                  <ContactForm title="" compact />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Broker Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-primary-500 uppercase tracking-wide mb-2">Complete Real Estate Solutions</h2>
            <h3 className="text-3xl font-bold text-slate-900 mb-4">More Than Just a Broker</h3>
            <p className="text-slate-600">We provide end-to-end support, ensuring your property buying journey is smooth, legally safe, and stress-free.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: HomeIcon, title: "Property Buying", desc: "Access to extensive database of new & resale properties." },
              { icon: Banknote, title: "Loan Assistance", desc: "Tie-ups with leading banks for quick home loan approvals." },
              { icon: FileText, title: "Legal Support", desc: "Verification of title documents and registration assistance." },
              { icon: Map, title: "Vastu Consultation", desc: "Expert advice to ensure your new home brings prosperity." }
            ].map((service, idx) => (
              <div key={idx} className="bg-slate-50 p-6 rounded-xl border border-slate-100 hover:shadow-lg hover:border-primary-200 transition-all group">
                <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center mb-4 group-hover:bg-primary-500 transition-colors">
                  <service.icon size={24} className="text-primary-500 group-hover:text-white transition-colors" />
                </div>
                <h4 className="font-bold text-lg text-slate-900 mb-2">{service.title}</h4>
                <p className="text-slate-600 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Premium Listings</h2>
              <p className="text-slate-600">Handpicked properties offering the best ROI and lifestyle.</p>
            </div>
            <Link to="/properties">
              <Button variant="outline" className="bg-white hover:bg-primary-50 text-primary-700 border-primary-200">
                View All Properties <ArrowRight size={16} className="ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map(prop => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        </div>
      </section>

      {/* Location Advantages */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="https://cdnbbsr.s3waas.gov.in/s34dd9cec1c21bc54eecb53786a2c5fa09/uploads/2025/08/20250821853483660.jpeg"
                alt="Saphale Nature"
                className="rounded-2xl shadow-xl w-full h-[400px] object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-sm font-bold text-primary-500 uppercase tracking-wide mb-2">Location Spotlight</h2>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">Why Saphale & Palghar?</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Strategically located on the Western Railway line, Saphale offers the perfect blend of connectivity and serenity. It is rapidly emerging as the preferred choice for affordable luxury living near Mumbai.
              </p>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="bg-primary-50 p-3 rounded-lg h-fit text-primary-700">
                    <Train size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Excellent Connectivity</h4>
                    <p className="text-slate-600 text-sm">Direct local trains to Mumbai, Virar, and Dahanu. Upcoming Bullet Train station nearby.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-primary-50 p-3 rounded-lg h-fit text-primary-700">
                    <Trees size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Green & Pollution Free</h4>
                    <p className="text-slate-600 text-sm">Surrounded by hills, rivers, and beaches. Clean air and peaceful life.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-primary-50 p-3 rounded-lg h-fit text-primary-700">
                    <TrendingUp size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">High Appreciation</h4>
                    <p className="text-slate-600 text-sm">With new infrastructure projects, property rates are set to soar.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-primary-900 text-primary-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-16 text-white">Your Journey to Home Ownership</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-primary-700 -z-0"></div>

            {[
              { icon: Phone, title: "Connect", desc: "Contact us with your requirements." },
              { icon: Map, title: "Site Visit", desc: "We arrange free site visits for you." },
              { icon: ClipboardCheck, title: "Selection", desc: "Choose the best unit & freeze price." },
              { icon: Key, title: "Possession", desc: "Complete paperwork & get keys." },
            ].map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mb-6 shadow-lg border-4 border-primary-800">
                  <step.icon size={28} className="text-white" />
                </div>
                <h4 className="font-bold text-xl mb-2 text-white">{step.title}</h4>
                <p className="text-primary-100 text-sm px-4">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-primary-900 text-white overflow-hidden relative border-t border-primary-800">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm font-bold text-primary-300 uppercase tracking-wide mb-2">Why Deal With Us?</h2>
              <h3 className="text-3xl md:text-4xl font-bold mb-6">Your Interest is Our Top Priority</h3>
              <p className="text-slate-400 mb-8 leading-relaxed text-lg">
                Unlike direct builders who push only their stock, we act as your unbiased consultant. We analyze your needs and suggest properties that truly fit your budget and goals.
              </p>

              <ul className="space-y-4">
                {[
                  "Zero Brokerage on New Projects",
                  "Guaranteed Best Market Rates",
                  "100% Transparency in Paperwork",
                  "Post-Purchase Support"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary-400 shrink-0" size={20} />
                    <span className="font-medium text-slate-200">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <Link to="/about">
                  <Button className="bg-primary-500 hover:bg-primary-600 text-white px-8 border-0">
                    Learn More About Us
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="bg-primary-800 p-8 rounded-2xl border border-primary-700 relative z-10 shadow-2xl">
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-primary-500/20 p-3 rounded-full text-primary-300">
                    <ShieldCheck size={32} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">RERA Approved</h4>
                    <p className="text-slate-400 text-sm">We only deal in RERA registered projects to ensure your capital safety.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary-500/20 p-3 rounded-full text-primary-300">
                    <Users size={32} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">Local Expertise</h4>
                    <p className="text-slate-400 text-sm">Deep understanding of Saphale & Palghar development plans and appreciation potential.</p>
                  </div>
                </div>
              </div>
              <div className="absolute top-4 left-4 w-full h-full border-2 border-primary-500/30 rounded-2xl -z-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">Trusted by Families</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MOCK_TESTIMONIALS.map(t => (
              <div key={t.id} className="bg-slate-50 p-8 rounded-xl border border-slate-100 hover:shadow-lg transition-shadow">
                <div className="flex text-amber-500 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-lg">{i < t.rating ? '★' : '☆'}</span>
                  ))}
                </div>
                <p className="text-slate-600 mb-6 italic leading-relaxed">"{t.comment}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center font-bold text-primary-700">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{t.name}</h4>
                    <p className="text-xs text-slate-500">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banking Partners */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-8">Loan Facility Available From</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2 text-xl font-bold text-slate-800"><Landmark /> HDFC Bank</div>
            <div className="flex items-center gap-2 text-xl font-bold text-slate-800"><Landmark /> SBI Home Loans</div>
            <div className="flex items-center gap-2 text-xl font-bold text-slate-800"><Landmark /> ICICI Bank</div>
            <div className="flex items-center gap-2 text-xl font-bold text-slate-800"><Landmark /> Axis Bank</div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-primary-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Start Your Property Journey Today</h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Contact Sai Housing for verified listings, transparent deals, and expert advice.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a href="tel:+919876543210" className="inline-flex items-center justify-center px-8 py-3 bg-white text-primary-800 rounded-lg font-bold hover:bg-slate-100 transition-colors">
              <Phone size={20} className="mr-2" /> Call Now
            </a>
            <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} className="inline-flex items-center justify-center px-8 py-3 bg-primary-500 text-white rounded-lg font-bold hover:bg-primary-600 transition-colors">
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
