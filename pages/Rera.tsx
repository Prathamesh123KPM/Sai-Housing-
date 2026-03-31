import React from 'react';
import { FileText, Download } from 'lucide-react';
import { RERA_ID, COMPANY_NAME } from '../constants';

const Rera: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Legal & RERA Documents</h1>
        
        <div className="bg-white p-8 rounded-xl shadow-sm mb-8 border border-emerald-100">
          <div className="flex items-start gap-4">
            <div className="bg-emerald-100 p-3 rounded-full">
              <FileText className="text-emerald-600" size={32} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800 mb-2">{COMPANY_NAME} RERA Registration</h2>
              <p className="text-slate-600 mb-4">
                We are fully compliant with the Real Estate (Regulation and Development) Act, 2016.
                Transparency is our core value.
              </p>
              <div className="bg-slate-100 p-4 rounded-md inline-block">
                <span className="text-sm text-slate-500 block mb-1">MahaRERA Registration No.</span>
                <span className="text-2xl font-mono font-bold text-slate-900">{RERA_ID}</span>
              </div>
              <p className="text-xs text-slate-500 mt-4">
                You can verify this details on the official <a href="https://maharera.mahaonline.gov.in/" target="_blank" rel="noreferrer" className="text-emerald-600 underline">MahaRERA website</a>.
              </p>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mb-6">Downloadable Documents</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            "Project Approval Certificate",
            "Commencement Certificate",
            "Layout Plan - Phase 1",
            "Sample Agreement for Sale"
          ].map((doc, idx) => (
            <div key={idx} className="bg-white p-4 rounded-lg shadow-sm flex justify-between items-center hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3">
                <FileText size={20} className="text-slate-400" />
                <span className="font-medium text-slate-700">{doc}</span>
              </div>
              <button className="text-emerald-600 hover:bg-emerald-50 p-2 rounded-full">
                <Download size={20} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Rera;