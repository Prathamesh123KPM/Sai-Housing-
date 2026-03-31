import React, { useState } from 'react';
import Button from './Button';
import { Lead } from '../types';

interface ContactFormProps {
  propertyId?: string;
  title?: string;
  compact?: boolean;
}

const ContactForm: React.FC<ContactFormProps> = ({ propertyId, title = "Get in Touch", compact = false }) => {
  const [formData, setFormData] = useState<Lead>({
    name: '',
    email: '',
    phone: '',
    message: '',
    propertyId: propertyId
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Simulate Submission
    setTimeout(() => {
      console.log("Submitting enquiry:", formData);
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '', propertyId });
    }, 1500);
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg ${compact ? 'p-6' : 'p-8'} border border-slate-100`}>
      <h3 className={`font-bold text-slate-800 mb-4 ${compact ? 'text-xl' : 'text-2xl'}`}>{title}</h3>
      
      {status === 'success' ? (
        <div className="text-center py-8">
          <div className="bg-primary-50 text-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h4 className="text-xl font-bold text-slate-800">Thank You!</h4>
          <p className="text-slate-600 mt-2">We have received your enquiry and will contact you shortly.</p>
          <Button variant="outline" className="mt-6" onClick={() => setStatus('idle')}>Send Another</Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
              placeholder="Your Full Name"
            />
          </div>
          
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
              placeholder="+91 98765 43210"
            />
          </div>

          {!compact && (
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email (Optional)</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                placeholder="john@example.com"
              />
            </div>
          )}

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message</label>
            <textarea
              id="message"
              name="message"
              rows={compact ? 2 : 4}
              required
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
              placeholder="I am interested in this property..."
            ></textarea>
          </div>

          <Button type="submit" fullWidth disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Sending...' : 'Send Enquiry'}
          </Button>
          <p className="text-xs text-slate-500 text-center mt-2">
            By submitting, you agree to our terms.
          </p>
        </form>
      )}
    </div>
  );
};

export default ContactForm;