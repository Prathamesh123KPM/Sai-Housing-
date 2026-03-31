import React from 'react';
import { MapPin, Phone, Mail, Clock, HelpCircle } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import { CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-slate-900 mb-4 text-center">Get in Touch</h1>
        <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
          Have questions about a property or need investment advice? We are here to help.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Contact Info & Map */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-emerald-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Phone className="text-emerald-600" size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2">Phone</h3>
                <p className="text-slate-600 font-medium">{CONTACT_INFO.phone}</p>
                <p className="text-sm text-slate-400 mt-1">Mon-Sun 9am to 9pm</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-emerald-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Mail className="text-emerald-600" size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2">Email</h3>
                <p className="text-slate-600 break-words font-medium">{CONTACT_INFO.email}</p>
                <p className="text-sm text-slate-400 mt-1">We reply within 24 hours</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm md:col-span-2 hover:shadow-md transition-shadow">
                <div className="bg-emerald-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <MapPin className="text-emerald-600" size={24} />
                </div>
                <h3 className="font-bold text-lg mb-2">Office Address</h3>
                <p className="text-slate-600">{CONTACT_INFO.address}</p>
              </div>
            </div>

            {/* Map Embed */}
            <div className="bg-white p-2 rounded-xl shadow-sm h-80 overflow-hidden border border-slate-100">
              <iframe 
                src={CONTACT_INFO.mapEmbedUrl} 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
                title="Office Location"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <ContactForm title="Send us a Message" />
          </div>
        </div>

        {/* NEW: FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Frequently Asked Questions</h2>
            <p className="text-slate-500">Common questions from our homebuyers.</p>
          </div>

          <div className="space-y-4">
            {[
              { q: "Do you charge brokerage from buyers?", a: "No, we do not charge any brokerage for new property bookings in our partner projects. We are authorized channel partners." },
              { q: "Can you help with home loans?", a: "Yes, we have tie-ups with major banks like SBI, HDFC, and ICICI to help you get the best loan rates and quick processing." },
              { q: "Are the properties RERA registered?", a: "Absolutely. We only deal with RERA-registered projects to ensure the safety of your investment." },
              { q: "Do you provide assistance with registration?", a: "Yes, our team guides you through the entire agreement and registration process at the registrar's office." },
              { q: "Can I schedule a site visit on weekends?", a: "Yes, we work 7 days a week. Please call us in advance to schedule a free site visit and pick-up service." }
            ].map((faq, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-2 flex items-start gap-3">
                  <HelpCircle size={20} className="text-emerald-500 shrink-0 mt-0.5" />
                  {faq.q}
                </h3>
                <p className="text-slate-600 ml-8">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;