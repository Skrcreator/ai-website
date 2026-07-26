import React, { useState } from 'react';
import { Star, CheckCircle2, MessageSquare, ExternalLink, ThumbsUp, Quote, Filter, Sparkles } from 'lucide-react';
import { ClinicData } from '../data/clinicData';

interface GoogleReviewsSectionProps {
  data: ClinicData;
  onOpenBookingModal: () => void;
}

export const GoogleReviewsSection: React.FC<GoogleReviewsSectionProps> = ({ data, onOpenBookingModal }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');

  const filterOptions = ['All', 'Acne Scars', 'Hair PRP', 'Laser', 'Melasma', 'Pediatric Care'];

  const filteredReviews = data.reviewsData.filter(review => {
    if (selectedFilter === 'All') return true;
    return review.treatmentReceived.toLowerCase().includes(selectedFilter.toLowerCase()) ||
           review.comment.toLowerCase().includes(selectedFilter.toLowerCase());
  });

  return (
    <section id="reviews" className="py-16 md:py-24 bg-slate-900 text-white relative overflow-hidden">
      
      {/* Decorative Glow Background */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-sky-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-300 rounded-full text-xs font-bold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
            <span>Google Maps Verified Social Proof</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Loved by <span className="text-sky-400">1,400+ Patients</span> Across Delhi NCR
          </h2>
          
          <p className="text-slate-400 text-base font-medium">
            Real patient experiences fetched directly from our official Google Business Profile.
          </p>
        </div>

        {/* Google Maps Summary Header Card */}
        <div className="bg-slate-800/90 border border-slate-700/80 rounded-3xl p-6 sm:p-8 mb-10 shadow-2xl backdrop-blur-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Rating Big Badge */}
            <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left space-y-2 border-b md:border-b-0 md:border-r border-slate-700 pb-6 md:pb-0 md:pr-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-extrabold text-xl text-slate-900 shadow-md">
                  G
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-white">
                    {data.googleRating} <span className="text-amber-400 font-normal text-2xl">/ 5.0</span>
                  </div>
                  <div className="flex text-amber-400 gap-1 my-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-xs font-semibold text-slate-300">
                Based on <strong className="text-white font-bold">{data.totalReviews.toLocaleString()} Verified Patient Reviews</strong> on Google Maps
              </div>

              <div className="pt-2 flex items-center gap-2">
                <a
                  href={data.googleMapsListingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs rounded-xl transition-colors cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Verify on Google Maps</span>
                </a>
              </div>
            </div>

            {/* Rating Breakdown Bar */}
            <div className="md:col-span-7 space-y-2 text-xs">
              
              <div className="flex items-center gap-3">
                <span className="w-12 text-slate-300 font-medium text-right">5 Stars</span>
                <div className="flex-1 h-2.5 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: '95%' }}></div>
                </div>
                <span className="w-10 text-slate-400 text-right">95%</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-12 text-slate-300 font-medium text-right">4 Stars</span>
                <div className="flex-1 h-2.5 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400/80 rounded-full" style={{ width: '4%' }}></div>
                </div>
                <span className="w-10 text-slate-400 text-right">4%</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-12 text-slate-300 font-medium text-right">3 Stars</span>
                <div className="flex-1 h-2.5 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-600 rounded-full" style={{ width: '1%' }}></div>
                </div>
                <span className="w-10 text-slate-400 text-right">1%</span>
              </div>

              <div className="pt-2 text-[11px] text-slate-400 flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>100% Organic Google Reviews from Verified Visitors at GK-1 Clinic</span>
              </div>

            </div>

          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 shrink-0">
            <Filter className="w-3.5 h-3.5 text-sky-400" />
            Filter By:
          </span>
          {filterOptions.map(opt => (
            <button
              key={opt}
              onClick={() => setSelectedFilter(opt)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedFilter === opt
                  ? 'bg-sky-500 text-white font-bold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-6 flex flex-col justify-between space-y-4 hover:border-sky-500/50 transition-all duration-300 shadow-lg relative group"
            >
              
              {/* Top Row: Patient Info & Rating */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  
                  <div className="flex items-center gap-3">
                    <img
                      src={rev.patientAvatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(rev.patientName)}&background=0284c7&color=fff`}
                      alt={rev.patientName}
                      className="w-10 h-10 rounded-full object-cover border border-slate-600"
                    />
                    <div>
                      <div className="font-bold text-white text-sm flex items-center gap-1.5">
                        <span>{rev.patientName}</span>
                        {rev.verifiedOnGoogle && (
                          <span className="w-4 h-4 bg-blue-500 text-white rounded-full flex items-center justify-center text-[9px] font-bold" title="Verified Google Reviewer">
                            ✓
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400">{rev.relativeTime}</div>
                    </div>
                  </div>

                  {/* Google Logo */}
                  <div className="w-6 h-6 bg-white/10 rounded-md flex items-center justify-center font-bold text-xs text-white">
                    G
                  </div>

                </div>

                {/* Stars & Treatment Tag */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex text-amber-400 gap-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>

                  <span className="text-[11px] font-bold text-sky-300 bg-sky-950/80 px-2.5 py-0.5 rounded-full border border-sky-800/60">
                    {rev.treatmentReceived}
                  </span>
                </div>

                {/* Comment Text */}
                <div className="relative">
                  <Quote className="w-6 h-6 text-slate-700 absolute -top-2 -left-2 rotate-180 opacity-50" />
                  <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed relative z-10 pt-1">
                    "{rev.comment}"
                  </p>
                </div>
              </div>

              {/* Doctor Reply Block (If Available) */}
              {rev.doctorReply && (
                <div className="mt-4 pt-3 border-t border-slate-700/80 bg-slate-900/60 p-3 rounded-xl space-y-1">
                  <div className="text-[11px] font-bold text-sky-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-sky-400" />
                    <span>Response from {data.doctorName} (Owner):</span>
                  </div>
                  <p className="text-[11px] text-slate-400 italic leading-relaxed">
                    "{rev.doctorReply}"
                  </p>
                </div>
              )}

            </div>
          ))}
        </div>

        {/* Bottom CTA for Google Maps */}
        <div className="mt-12 text-center space-y-4">
          <a
            href={data.googleMapsListingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-slate-900 hover:bg-slate-100 font-bold text-sm rounded-xl shadow-lg transition-colors cursor-pointer"
          >
            <div className="w-5 h-5 bg-blue-600 text-white rounded font-bold text-xs flex items-center justify-center">
              G
            </div>
            <span>Read All 1,420+ Reviews on Google Maps &rarr;</span>
          </a>
        </div>

      </div>
    </section>
  );
};
