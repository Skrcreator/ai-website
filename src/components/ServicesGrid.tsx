import React, { useState } from 'react';
import { Sparkles, Zap, Sun, ShieldCheck, Activity, Heart, Shield, Check, Clock, Tag, MessageSquare, ChevronRight } from 'lucide-react';
import { ClinicData, ServiceItem } from '../data/clinicData';

interface ServicesGridProps {
  data: ClinicData;
  onSelectService: (serviceName: string) => void;
  selectedTagFilter?: string;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ data, onSelectService, selectedTagFilter }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = [
    'All',
    'Acne & Scars',
    'Hair & Scalp',
    'Laser Treatments',
    'Skin Care',
    'Anti-Aging',
    'Pediatric & Clinical'
  ];

  const filteredServices = data.servicesList.filter(service => {
    if (activeCategory === 'All') return true;
    return service.category === activeCategory;
  });

  // Icon mapping
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-sky-600" />;
      case 'Zap': return <Zap className="w-5 h-5 text-amber-500" />;
      case 'Sun': return <Sun className="w-5 h-5 text-rose-500" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-emerald-600" />;
      case 'Activity': return <Activity className="w-5 h-5 text-indigo-600" />;
      case 'Heart': return <Heart className="w-5 h-5 text-pink-600" />;
      case 'Shield': return <Shield className="w-5 h-5 text-blue-600" />;
      default: return <Sparkles className="w-5 h-5 text-sky-600" />;
    }
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-block px-3 py-1 bg-sky-100 text-sky-800 rounded-full text-xs font-bold uppercase tracking-wider">
            Specialized Treatments & Procedures
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Evidence-Based Clinical & Cosmetic Dermatology
          </h2>
          <p className="text-slate-600 font-medium text-base sm:text-lg">
            All procedures are personally evaluated, prescribed, and performed under the expert supervision of <strong className="text-slate-800">{data.doctorName} (AIIMS MD)</strong>.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-sky-700 text-white shadow-md shadow-sky-700/20'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-slate-200/80 hover:border-sky-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
            >
              
              {/* Top Card Section */}
              <div className="p-6 space-y-4">
                
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-2">
                  <div className="p-2.5 bg-sky-50 rounded-xl border border-sky-100 group-hover:scale-105 transition-transform">
                    {getServiceIcon(service.iconName)}
                  </div>
                  
                  {service.isPopular && (
                    <span className="bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-600 fill-current" />
                      Most Requested
                    </span>
                  )}
                </div>

                {/* Title & Short Description */}
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
                    {service.category}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5 group-hover:text-sky-700 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm font-medium mt-2 leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>

                {/* Benefits Bullet List */}
                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    Key Clinical Benefits:
                  </div>
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* Treated Conditions Tags */}
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {service.conditionsTreated.map((cond, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md"
                    >
                      {cond}
                    </span>
                  ))}
                </div>

              </div>

              {/* Card Footer Actions */}
              <div className="p-4 bg-slate-50/80 border-t border-slate-100 space-y-3">
                
                {/* Duration & Price Estimate */}
                <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    ~{service.durationMinutes} mins
                  </span>
                  <span className="text-slate-900 font-bold bg-white px-2.5 py-1 rounded-md border border-slate-200">
                    {service.priceEstimate}
                  </span>
                </div>

                {/* Book Action Button */}
                <button
                  onClick={() => onSelectService(service.name)}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Book {service.name} via WhatsApp</span>
                </button>

              </div>

            </div>
          ))}
        </div>

        {/* Bottom Custom Advice Callout */}
        <div className="mt-12 bg-sky-900 text-white rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl font-bold">Unsure which treatment fits your skin or hair concern?</h3>
            <p className="text-sky-200 text-sm font-medium">
              Send a quick WhatsApp message or photo for a preliminary guidance by our medical front desk.
            </p>
          </div>
          <button
            onClick={() => onSelectService('General Skin & Hair Consultation')}
            className="px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm rounded-2xl shadow-lg transition-all flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Ask Dr. Radhika on WhatsApp</span>
          </button>
        </div>

      </div>
    </section>
  );
};
