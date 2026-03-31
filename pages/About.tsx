import React from 'react';
import { Shield, Target, Award, Users, Quote, Briefcase, History, CreditCard } from 'lucide-react';
import { COMPANY_NAME, CONTACT_INFO } from '../constants';
import Mahavir from "../mahavirgarden.jpeg"

const About: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Hero */}
      <div className="bg-emerald-800 py-20 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About {COMPANY_NAME}</h1>
          <p className="text-xl text-emerald-100 max-w-2xl mx-auto leading-relaxed">
            Building trust, delivering dreams, and creating communities in Saphale & Palghar since 2008.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <div className="relative">
              <img
                src={Mahavir}
                alt="Sai Housing Office"
                className="rounded-lg shadow-xl w-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-lg shadow-lg hidden md:block border-l-4 border-emerald-500">
                <p className="text-4xl font-bold text-emerald-600 mb-1">15+</p>
                <p className="text-slate-600 text-sm font-semibold uppercase tracking-wide">Years of Excellence</p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Who We Are</h2>
            <p className="text-slate-600 mb-4 leading-relaxed text-lg">
              Sai Housing is a premier real estate consultancy and development firm based in Saphale, Palghar. Founded by Mr. Mitesh Shah, our journey began with a simple mission: to make home ownership accessible, transparent, and hassle-free for everyone.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed text-lg">
              With deep roots in the Palghar district, we understand the local market better than anyone. We don't just sell properties; we guide you to make the right investment for your future. Whether it is affordable apartments, luxury villas, or investment plots, we ensure every deal is legally sound and value-driven.
            </p>

            {/* Loan Facility Highlight */}
            <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 mb-8 rounded-r-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-emerald-100 rounded-full shrink-0">
                  <CreditCard className="w-8 h-8 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">100% Loan Facility</h3>
                  <p className="text-emerald-800 font-medium italic">Available with or without income proof</p>
                  <p className="text-slate-600 text-sm mt-1">We assist you in every step of the documentation process to ensure a hassle-free loan approval.</p>
                </div>
              </div>
            </div>
            <div className="flex gap-8">
              <div>
                <span className="block text-3xl font-bold text-slate-900">500+</span>
                <span className="text-sm text-slate-500">Happy Families</span>
              </div>
              <div className="w-px bg-slate-300"></div>
              <div>
                <span className="block text-3xl font-bold text-slate-900">20+</span>
                <span className="text-sm text-slate-500">Projects Completed</span>
              </div>
              <div className="w-px bg-slate-300"></div>
              <div>
                <span className="block text-3xl font-bold text-slate-900">100%</span>
                <span className="text-sm text-slate-500">Transparency</span>
              </div>
            </div>
          </div>
        </div>

        {/* NEW: Founder's Message */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-slate-100 mb-20 relative">
          <Quote className="absolute top-8 left-8 text-emerald-100 w-16 h-16 -z-0 transform -scale-x-100" />
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="w-32 h-32 shrink-0 rounded-full overflow-hidden border-4 border-emerald-100 shadow-inner">
              <img src="https://picsum.photos/seed/mitesh/200/200" alt="Mitesh Shah" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">A Note from the Founder</h3>
              <p className="text-slate-600 italic leading-relaxed mb-4">
                "Real estate is not just about bricks and mortar; it's about people and their dreams. At Sai Housing, we strive to treat every client's investment as if it were our own. Our reputation is built on one simple principle: Honesty."
              </p>
              <div>
                <p className="font-bold text-slate-900">Mitesh Shah</p>
                <p className="text-sm text-emerald-600">Founder & CEO</p>
              </div>
            </div>
          </div>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border-t-4 border-emerald-500">
            <Target className="text-emerald-600 mb-4" size={40} />
            <h3 className="text-xl font-bold mb-3">Our Mission</h3>
            <p className="text-slate-600">To provide high-quality, legally clear, and affordable housing solutions that exceed customer expectations.</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border-t-4 border-emerald-500">
            <Award className="text-emerald-600 mb-4" size={40} />
            <h3 className="text-xl font-bold mb-3">Our Values</h3>
            <p className="text-slate-600">Transparency, Integrity, and Customer Satisfaction are the pillars of our business.</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border-t-4 border-emerald-500">
            <Users className="text-emerald-600 mb-4" size={40} />
            <h3 className="text-xl font-bold mb-3">Our Approach</h3>
            <p className="text-slate-600">We believe in building long-term relationships, not just closing deals. We are with you at every step.</p>
          </div>
        </div>

        {/* NEW: Simple Timeline */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Our Journey</h2>
          <div className="space-y-8 max-w-3xl mx-auto">
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold text-sm shrink-0">2008</div>
                <div className="h-full w-0.5 bg-slate-200 my-2"></div>
              </div>
              <div className="pb-8">
                <h4 className="text-lg font-bold text-slate-900">Inception</h4>
                <p className="text-slate-600">Started as a small consultancy firm in Saphale with a vision to organize the local real estate market.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold text-sm shrink-0">2012</div>
                <div className="h-full w-0.5 bg-slate-200 my-2"></div>
              </div>
              <div className="pb-8">
                <h4 className="text-lg font-bold text-slate-900">Expansion</h4>
                <p className="text-slate-600">Expanded operations to Palghar and Boisar. Completed our first sole-selling project.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold text-sm shrink-0">2018</div>
                <div className="h-full w-0.5 bg-slate-200 my-2"></div>
              </div>
              <div className="pb-8">
                <h4 className="text-lg font-bold text-slate-900">RERA Compliance</h4>
                <p className="text-slate-600">Achieved 100% RERA compliance for all our partner projects, ensuring absolute safety for our clients.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold text-sm shrink-0">2024</div>
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">Going Digital</h4>
                <p className="text-slate-600">Launched our new digital platform to serve clients better and reach a wider audience.</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-emerald-600 rounded-2xl p-10 text-center text-white shadow-xl">
          <h2 className="text-3xl font-bold mb-4">Visit Our Office</h2>
          <p className="text-lg text-emerald-100 mb-8 max-w-2xl mx-auto">
            Come meet us for a cup of coffee and let's discuss your real estate needs.
          </p>
          <p className="font-semibold text-xl mb-2">{CONTACT_INFO.address}</p>
          <div className="mt-6 flex justify-center gap-4">
            <a href={`tel:${CONTACT_INFO.phone}`} className="px-6 py-2 bg-white text-emerald-800 rounded-full font-bold hover:bg-emerald-50 transition-colors">Call Us</a>
            <a href="/contact" className="px-6 py-2 border-2 border-white text-white rounded-full font-bold hover:bg-emerald-700 transition-colors">View Map</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;