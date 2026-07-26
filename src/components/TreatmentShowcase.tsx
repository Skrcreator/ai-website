import React from 'react';
import { Sparkles, CheckCircle2, Clock, Calendar, ShieldCheck, Heart } from 'lucide-react';
import { ClinicData } from '../data/clinicData';

interface TreatmentShowcaseProps {
  data: ClinicData;
  onOpenBookingModal: (serviceName?: string) => void;
}

export const TreatmentShowcase: React.FC<TreatmentShowcaseProps> = ({ data, onOpenBookingModal }) => {
  return (
    <section id="results" className="py-16 md:py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-block px-3 py-1 bg-sky-100 text-sky-800 rounded-full text-xs font-bold uppercase tracking-wider">
            Clinical Case Transformations
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Real Dermatological Outcomes & Case Studies
          </h2>
          <p className="text-slate-600 font-medium text-base">
            Every case is managed with high medical ethics, standardized photography, and progress tracking.
          </p>
        </div>

        {/* Case Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.beforeAfterCases.map((item) => (
            <div
              key={item.id}
              className="bg-slate-50 rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-5 hover:shadow-xl transition-all duration-300"
            >
              
              <div className="space-y-4">
                
                {/* Category & Badge */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-100 px-2.5 py-1 rounded-md">
                    {item.category}
                  </span>

                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-md flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    {item.satisfactionScore}% Patient Rating
                  </span>
                </div>

                {/* Case Title */}
                <h3 className="text-lg font-bold text-slate-900 leading-snug">
                  {item.title}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
                  {item.description}
                </p>

                {/* Treatment Duration & Sessions */}
                <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                    <div className="text-slate-400 font-semibold text-[10px] uppercase">Treatment Time</div>
                    <div className="text-slate-900 font-bold flex items-center gap-1 mt-0.5">
                      <Clock className="w-3.5 h-3.5 text-sky-600" />
                      {item.treatmentDuration}
                    </div>
                  </div>

                  <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                    <div className="text-slate-400 font-semibold text-[10px] uppercase">Sessions Done</div>
                    <div className="text-slate-900 font-bold flex items-center gap-1 mt-0.5">
                      <Calendar className="w-3.5 h-3.5 text-sky-600" />
                      {item.sessionsCount} Sessions
                    </div>
                  </div>
                </div>

                {/* Result Summary Box */}
                <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl space-y-1">
                  <div className="text-[11px] font-bold text-emerald-900 uppercase tracking-wider">
                    Observed Transformation:
                  </div>
                  <div className="text-xs font-bold text-emerald-800">
                    "{item.resultSummary}"
                  </div>
                </div>

              </div>

              {/* Action Button */}
              <button
                onClick={() => onOpenBookingModal(item.title)}
                className="w-full py-2.5 bg-sky-800 hover:bg-sky-900 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Consult Dr. Radhika for {item.category}
              </button>

            </div>
          ))}
        </div>

        {/* Privacy Note */}
        <div className="mt-8 text-center text-xs text-slate-500 font-medium">
          🔒 *Patient confidentiality and privacy are strictly preserved according to Indian Medical Council ethics guidelines.
        </div>

      </div>
    </section>
  );
};
