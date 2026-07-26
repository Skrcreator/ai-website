import React from 'react';
import { MessageSquare, Phone, MapPin } from 'lucide-react';
import { ClinicData } from '../data/clinicData';

interface MobileQuickDockProps {
  data: ClinicData;
  onOpenBookingModal: () => void;
}

export const MobileQuickDock: React.FC<MobileQuickDockProps> = ({ data, onOpenBookingModal }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 p-2.5 shadow-2xl">
      <div className="grid grid-cols-2 gap-2">
        
        {/* Call Button */}
        <a
          href={`tel:${data.contactNumber.replace(/[^0-9+]/g, '')}`}
          className="py-2.5 px-3 bg-slate-100 active:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl flex items-center justify-center gap-2 border border-slate-300"
        >
          <Phone className="w-4 h-4 text-sky-700" />
          <span>Call Clinic</span>
        </a>

        {/* WhatsApp Button */}
        <button
          onClick={onOpenBookingModal}
          className="py-2.5 px-3 bg-emerald-600 active:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md shadow-emerald-600/30 cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 fill-white/20" />
          <span>WhatsApp Booking</span>
        </button>

      </div>
    </div>
  );
};
