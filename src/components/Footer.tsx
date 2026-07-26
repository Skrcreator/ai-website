import React from 'react';
import { ShieldCheck, Heart, MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import { ClinicData } from '../data/clinicData';

interface FooterProps {
  data: ClinicData;
  onOpenBookingModal: () => void;
  onOpenConfigurator: () => void;
}

export const Footer: React.FC<FooterProps> = ({ data, onOpenBookingModal, onOpenConfigurator }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-24 sm:pb-16 border-t border-slate-800 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Col 1: Clinic & Doctor Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-sky-600 flex items-center justify-center font-extrabold text-white text-lg">
                A
              </div>
              <div>
                <span className="font-bold text-white text-base block">{data.clinicName}</span>
                <span className="text-xs text-sky-400 font-semibold">{data.doctorName} (AIIMS)</span>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed">
              {data.degrees}. Delhi NCR's premier center for advanced skin, hair loss PRP, laser hair reduction, and acne scar revision.
            </p>

            <div className="pt-1 flex items-center gap-2 text-xs font-semibold text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
              <span>DMC Reg No: {data.medicalRegistrationNo}</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase text-xs tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#services" className="hover:text-sky-400 transition-colors">Specialized Services</a></li>
              <li><a href="#doctor" className="hover:text-sky-400 transition-colors">Doctor Profile & AIIMS Credentials</a></li>
              <li><a href="#reviews" className="hover:text-sky-400 transition-colors">Google Maps Reviews ({data.totalReviews}+)</a></li>
              <li><a href="#results" className="hover:text-sky-400 transition-colors">Clinical Results & Cases</a></li>
              <li><a href="#location" className="hover:text-sky-400 transition-colors">Location, Map & Timings</a></li>
              <li><a href="#faqs" className="hover:text-sky-400 transition-colors">Patient FAQs</a></li>
            </ul>
          </div>

          {/* Col 3: Contact Details */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase text-xs tracking-wider">Contact & Location</h4>
            <div className="space-y-2 text-slate-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{data.clinicAddress}, {data.city} - {data.pinCode}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <a href={`tel:${data.contactNumber.replace(/[^0-9+]/g, '')}`} className="text-white font-bold hover:underline">
                  {data.contactNumber}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{data.clinicEmail}</span>
              </p>
            </div>
          </div>

          {/* Col 4: Google Maps & Configurator */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase text-xs tracking-wider">Google Maps Rating</h4>
            
            <a
              href={data.googleMapsListingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-slate-800 rounded-xl border border-slate-700 block hover:border-sky-500 transition-colors"
            >
              <div className="flex items-center justify-between text-xs font-bold text-white">
                <span className="flex items-center gap-1.5">
                  <span className="w-5 h-5 bg-white text-slate-900 rounded flex items-center justify-center text-[10px]">G</span>
                  <span>Google Business Profile</span>
                </span>
                <span className="text-amber-400">{data.googleRating} ★</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                {data.totalReviews.toLocaleString()} verified patient ratings in Greater Kailash, Delhi
              </p>
            </a>

            <button
              onClick={onOpenConfigurator}
              className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
            >
              ⚙️ Live Data Configurator
            </button>
          </div>

        </div>

        {/* Medical Disclaimer */}
        <div className="pt-8 border-t border-slate-800 text-[11px] text-slate-500 space-y-2 leading-relaxed">
          <p>
            <strong>Medical Disclaimer:</strong> Information provided on this website is for general educational and informational purposes only and does not constitute formal medical diagnosis or treatment advice. Individual treatment outcomes may vary based on skin type, health history, and medical compliance. Always consult a qualified dermatologist for specific medical concerns.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 text-slate-400">
            <div>
              © {new Date().getFullYear()} {data.clinicName}. All Rights Reserved. Practice managed by {data.doctorName}.
            </div>
            <div className="flex items-center gap-4">
              <span>Privacy Policy</span>
              <span>•</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};
