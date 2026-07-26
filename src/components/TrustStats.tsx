import React from 'react';
import { Star, Users, Award, ShieldCheck, HeartHandshake } from 'lucide-react';
import { ClinicData } from '../data/clinicData';

interface TrustStatsProps {
  data: ClinicData;
}

export const TrustStats: React.FC<TrustStatsProps> = ({ data }) => {
  const stats = [
    {
      id: 'stat-rating',
      icon: Star,
      value: `${data.googleRating} ★`,
      label: 'Google Maps Rating',
      sublabel: `Based on ${data.totalReviews.toLocaleString()} verified patient reviews`,
      color: 'text-amber-500 bg-amber-50 border-amber-200'
    },
    {
      id: 'stat-experience',
      icon: Award,
      value: `${data.experienceYears}+ Years`,
      label: 'Clinical Experience',
      sublabel: 'Ex-AIIMS Resident & Senior Consultant',
      color: 'text-sky-600 bg-sky-50 border-sky-200'
    },
    {
      id: 'stat-patients',
      icon: Users,
      value: data.patientsTreatedCount,
      label: 'Patients Treated',
      sublabel: 'Across Delhi NCR & international visitors',
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200'
    },
    {
      id: 'stat-lasers',
      icon: ShieldCheck,
      value: data.laserTreatmentsCount,
      label: 'FDA Laser & PRP Cases',
      sublabel: 'Alma Soprano & GFC growth procedures',
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200'
    },
  ];

  return (
    <section className="bg-white py-10 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((item) => {
            const IconComponent = item.icon;
            return (
              <div 
                key={item.id}
                className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 hover:border-sky-300 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2.5 rounded-xl border ${item.color}`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Verified
                  </span>
                </div>

                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    {item.value}
                  </div>
                  <div className="text-sm font-bold text-slate-800 mt-1">
                    {item.label}
                  </div>
                  <p className="text-xs text-slate-500 font-medium mt-0.5 line-clamp-1">
                    {item.sublabel}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
