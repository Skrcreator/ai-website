import React from 'react';
import { MapPin, Navigation, Clock, Phone, Mail, Car, Accessibility, ExternalLink, CheckCircle2 } from 'lucide-react';
import { ClinicData } from '../data/clinicData';
import { getClinicStatus } from '../utils/timeUtils';

interface LocationAndHoursProps {
  data: ClinicData;
  onOpenBookingModal: () => void;
}

export const LocationAndHours: React.FC<LocationAndHoursProps> = ({ data, onOpenBookingModal }) => {
  const status = getClinicStatus(data.operatingHours);

  return (
    <section id="location" className="py-16 md:py-24 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-block px-3 py-1 bg-sky-100 text-sky-800 rounded-full text-xs font-bold uppercase tracking-wider">
            Visit Our Clinic in South Delhi
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Clinic Location, Metro Guide & Timings
          </h2>
          <p className="text-slate-600 font-medium text-base">
            Conveniently situated in <strong className="text-slate-900">{data.locality}</strong>, easily accessible via Delhi Metro & road networks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Address, Metro Guide & Timings */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Address Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-3 bg-rose-50 text-rose-600 rounded-xl border border-rose-100 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-900 text-lg">{data.clinicName}</h3>
                  <p className="text-sm text-slate-700 font-medium leading-relaxed">
                    {data.clinicAddress}, {data.city} - {data.pinCode}
                  </p>
                </div>
              </div>

              {/* Landmark & Metro */}
              <div className="space-y-2 pt-3 border-t border-slate-100 text-xs">
                <div className="flex items-start gap-2 text-slate-700">
                  <span className="font-bold text-slate-900 shrink-0">📍 Landmark:</span>
                  <span>{data.landmark}</span>
                </div>
                <div className="flex items-start gap-2 text-slate-700">
                  <span className="font-bold text-sky-800 shrink-0">🚇 Nearest Metro:</span>
                  <span>{data.nearestMetro}</span>
                </div>
              </div>

              {/* Parking & Accessibility */}
              <div className="flex items-center gap-4 pt-2 text-xs font-semibold text-slate-600">
                {data.parkingAvailable && (
                  <span className="flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                    <Car className="w-3.5 h-3.5" />
                    Valet & Street Parking
                  </span>
                )}
                {data.wheelchairAccessible && (
                  <span className="flex items-center gap-1.5 text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-200">
                    <Accessibility className="w-3.5 h-3.5" />
                    Wheelchair Accessible
                  </span>
                )}
              </div>

              {/* Direction CTAs */}
              <div className="pt-2 flex items-center gap-3">
                <a
                  href={data.googleMapsListingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-sky-700 hover:bg-sky-800 text-white font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions on Google Maps</span>
                </a>
              </div>

            </div>

            {/* Timings Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-slate-900 text-base">
                  <Clock className="w-5 h-5 text-sky-600" />
                  <span>Consultation Hours</span>
                </div>

                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  status.isOpen ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-amber-100 text-amber-800 border border-amber-300'
                }`}>
                  {status.statusText}
                </span>
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm">
                {data.operatingHours.map((schedule, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="font-bold text-slate-800">{schedule.dayRange}</span>
                    <span className="font-semibold text-sky-900">{schedule.timing}</span>
                  </div>
                ))}
              </div>

              <div className="p-3 bg-sky-50 border border-sky-100 rounded-xl text-xs text-sky-900 font-medium">
                💡 <strong>Prior Appointment Recommended:</strong> Walk-ins welcome, but appointment patients receive priority to avoid waiting time.
              </div>

            </div>

          </div>

          {/* Right Column: Google Maps Embed Placeholder */}
          <div className="lg:col-span-7 bg-white p-4 rounded-3xl border border-slate-200 shadow-md space-y-4">
            
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-blue-600 text-white rounded font-bold text-xs flex items-center justify-center">
                  G
                </div>
                <span className="font-bold text-slate-900 text-sm">Google Maps Live Location</span>
              </div>

              <a
                href={data.googleMapsListingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-sky-700 hover:underline flex items-center gap-1"
              >
                <span>Open in Google Maps App</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Map Frame */}
            <div className="w-full h-96 sm:h-[450px] rounded-2xl overflow-hidden border border-slate-200 relative bg-slate-100">
              <iframe
                title="AuraSkin Dermatology Google Maps Location"
                src={data.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              ></iframe>
            </div>

            <div className="p-3 bg-slate-100 rounded-xl flex items-center justify-between text-xs text-slate-600 font-medium">
              <span>📍 {data.locality}, New Delhi, Delhi 110048</span>
              <span className="font-bold text-slate-800">Rated {data.googleRating} ★ on Google Maps</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
