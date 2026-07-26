import React, { useState } from 'react';
import { Star, ShieldCheck, MessageSquare, Phone, MapPin, Award, CheckCircle2, Search, ArrowRight, Sparkles } from 'lucide-react';
import { ClinicData } from '../data/clinicData';

interface HeroProps {
  data: ClinicData;
  onOpenBookingModal: (serviceName?: string) => void;
  onSearchSelectService: (serviceName: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ data, onOpenBookingModal, onSearchSelectService }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const quickFilterTags = [
    'Acne & Scars',
    'Hair Fall PRP',
    'Laser Hair Removal',
    'Pigmentation & Melasma',
    'Botox & Fillers',
    'HydraFacial'
  ];

  const filteredServices = searchQuery.trim()
    ? data.servicesList.filter(s => 
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        s.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <section className="relative bg-gradient-to-b from-sky-50/70 via-white to-slate-50 pt-8 pb-16 md:pt-12 md:pb-24 overflow-hidden">
      
      {/* Background Decorative Medical Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-200/30 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Core Value Proposition & Conversion Triggers */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Google Rating Trust Badge Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-slate-200/80 rounded-full shadow-sm hover:shadow transition-shadow">
              <div className="w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xs">
                G
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                <span className="text-amber-500 font-bold flex items-center gap-0.5">
                  {data.googleRating}
                  <Star className="w-3.5 h-3.5 fill-current inline" />
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-700">{data.totalReviews.toLocaleString()} Verified Google Reviews</span>
              </div>
            </div>

            {/* Doctor Name & Heading */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-100/80 text-sky-800 rounded-lg text-xs font-semibold tracking-wide uppercase">
                <Award className="w-3.5 h-3.5 text-sky-600" />
                <span>{data.experienceYears}+ Years Experience • Ex-AIIMS New Delhi</span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Advanced Skin, Hair & Laser Care by <span className="text-sky-700">{data.doctorName}</span>
              </h1>
              
              <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed max-w-2xl">
                {data.degrees}. Evidence-based dermatological care, US-FDA approved laser technologies, and natural hair restoration in {data.locality}, New Delhi.
              </p>
            </div>

            {/* Key Clinical Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
              <div className="flex items-start gap-2 text-xs font-semibold text-slate-700 bg-white/80 backdrop-blur-sm p-2.5 rounded-xl border border-slate-200/70 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>100% Doctor-Led Consultations</span>
              </div>
              <div className="flex items-start gap-2 text-xs font-semibold text-slate-700 bg-white/80 backdrop-blur-sm p-2.5 rounded-xl border border-slate-200/70 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>US-FDA Approved Equipment</span>
              </div>
              <div className="flex items-start gap-2 text-xs font-semibold text-slate-700 bg-white/80 backdrop-blur-sm p-2.5 rounded-xl border border-slate-200/70 shadow-2xs col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>No Unnecessary Prescriptions</span>
              </div>
            </div>

            {/* Conversion CTA Group */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              
              {/* Primary WhatsApp Button */}
              <button
                onClick={() => onOpenBookingModal()}
                className="px-6 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base rounded-2xl shadow-lg shadow-emerald-600/25 hover:shadow-emerald-600/40 transition-all flex items-center justify-center gap-3 cursor-pointer group transform active:scale-95"
              >
                <MessageSquare className="w-5 h-5 fill-white/20 group-hover:scale-110 transition-transform" />
                <span>Book Appointment via WhatsApp</span>
                <ArrowRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Call Direct */}
              <a
                href={`tel:${data.contactNumber.replace(/[^0-9+]/g, '')}`}
                className="px-5 py-4 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm sm:text-base rounded-2xl border border-slate-300 shadow-sm transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-sky-700" />
                <span>Call Clinic</span>
              </a>

            </div>

            {/* Quick Consultation Fee & Locality Hint */}
            <div className="flex items-center gap-4 text-xs font-medium text-slate-500 pt-1">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                First Consultation: <strong className="text-slate-800">{data.consultationFee.split('|')[0]}</strong>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-rose-500" />
                Near GK Metro Station
              </span>
            </div>

            {/* Interactive Quick Treatment Search */}
            <div className="pt-4 border-t border-slate-200/80 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                <span>Quick Treatment / Symptom Finder</span>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  placeholder="e.g. Acne Scars, Hair PRP, Melasma, Laser Hair Removal..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 shadow-2xs"
                />

                {/* Dropdown Results */}
                {searchQuery.trim().length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-xl z-30 max-h-60 overflow-y-auto p-2 space-y-1">
                    {filteredServices.length > 0 ? (
                      filteredServices.map(service => (
                        <div
                          key={service.id}
                          onClick={() => {
                            onSearchSelectService(service.name);
                            setSearchQuery('');
                          }}
                          className="p-2.5 hover:bg-sky-50 rounded-lg cursor-pointer transition-colors flex items-center justify-between"
                        >
                          <div>
                            <div className="text-sm font-bold text-slate-900">{service.name}</div>
                            <div className="text-xs text-slate-500 line-clamp-1">{service.shortDesc}</div>
                          </div>
                          <span className="text-xs font-semibold text-sky-700 bg-sky-100 px-2 py-1 rounded">
                            Select &rarr;
                          </span>
                        </div>
                      ))
                    ) : (
                      <div className="p-3 text-xs text-slate-500 text-center">
                        No specific match found. Click "Book via WhatsApp" to consult Dr. Radhika for any skin/hair condition.
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Quick Filter Tags */}
              <div className="flex items-center gap-1.5 flex-wrap pt-1">
                <span className="text-[11px] font-medium text-slate-500">Popular:</span>
                {quickFilterTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => onSearchSelectService(tag)}
                    className="text-[11px] font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 px-2.5 py-1 rounded-full border border-sky-200/80 transition-colors cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Doctor Portrait Card with High Trust Callouts */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Doctor Card Frame */}
              <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200/80 shadow-2xl relative overflow-hidden group">
                
                {/* Doctor Image Container */}
                <div className="relative rounded-2xl overflow-hidden aspect-4/5 bg-slate-100 mb-4">
                  <img
                    src={data.doctorPhotoUrl}
                    alt={data.doctorName}
                    className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
                  />
                  
                  {/* Overlay Gradient for Badge Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>

                  {/* Top Qualification Badge */}
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-100 shadow-md flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-sky-600" />
                    <span className="text-xs font-bold text-slate-900">AIIMS MD Gold Medalist</span>
                  </div>

                  {/* Bottom Image Overlay Details */}
                  <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                    <div className="text-xl font-bold">{data.doctorName}</div>
                    <div className="text-xs text-slate-200 font-medium leading-tight">
                      {data.designation}
                    </div>
                  </div>
                </div>

                {/* Trust Highlights Grid below Doctor Photo */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  
                  {/* Card 1: Google Rating */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-1 text-amber-500 font-bold text-lg">
                      <span>{data.googleRating}</span>
                      <Star className="w-4 h-4 fill-current inline" />
                    </div>
                    <p className="text-[11px] font-semibold text-slate-600 leading-tight">
                      {data.totalReviews.toLocaleString()}+ Google Reviews
                    </p>
                  </div>

                  {/* Card 2: Patients Treated */}
                  <div className="bg-sky-50 p-3 rounded-xl border border-sky-100">
                    <div className="text-sky-800 font-bold text-lg">
                      {data.patientsTreatedCount}
                    </div>
                    <p className="text-[11px] font-semibold text-sky-900 leading-tight">
                      Satisfied Patients
                    </p>
                  </div>

                </div>

                {/* Clinic Location Badge */}
                <div className="mt-3 p-3 bg-slate-900 text-white rounded-xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
                    <span className="font-medium text-slate-200 truncate">{data.locality}, New Delhi</span>
                  </div>
                  <a 
                    href="#location" 
                    className="text-sky-300 font-bold hover:underline shrink-0 ml-2"
                  >
                    View Map &rarr;
                  </a>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
