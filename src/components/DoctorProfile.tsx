import React from 'react';
import { Award, ShieldCheck, CheckCircle2, GraduationCap, Building, Sparkles, FileText } from 'lucide-react';
import { ClinicData } from '../data/clinicData';

interface DoctorProfileProps {
  data: ClinicData;
  onOpenBookingModal: () => void;
}

export const DoctorProfile: React.FC<DoctorProfileProps> = ({ data, onOpenBookingModal }) => {
  return (
    <section id="doctor" className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Doctor Photo & Official Badges */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative">
              
              {/* Doctor Main Image */}
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-slate-100">
                <img
                  src={data.doctorPhotoUrl}
                  alt={data.doctorName}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent"></div>
                
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-2xl font-bold">{data.doctorName}</div>
                  <div className="text-xs text-sky-200 font-medium">{data.designation}</div>
                  <div className="text-[11px] text-slate-300 font-mono mt-1">
                    Reg. No: {data.medicalRegistrationNo} (Delhi Medical Council)
                  </div>
                </div>
              </div>

              {/* AIIMS Credential Floating Card */}
              <div className="mt-4 p-4 bg-sky-50 border border-sky-200 rounded-2xl flex items-center gap-3">
                <div className="p-2.5 bg-sky-700 text-white rounded-xl">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-900">
                    AIIMS Alumni Credentials
                  </div>
                  <div className="text-sm font-semibold text-slate-800">
                    MD in Dermatology, Venereology & Leprosy
                  </div>
                  <div className="text-xs text-slate-600">
                    All India Institute of Medical Sciences (AIIMS New Delhi)
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Bio, Philosophy & Accolades */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-2">
              <span className="px-3 py-1 bg-sky-100 text-sky-800 rounded-full text-xs font-bold uppercase tracking-wider">
                Doctor Profile & Expertise
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Meet {data.doctorName}
              </h2>
              <p className="text-lg font-semibold text-sky-700">
                {data.experienceYears}+ Years of Clinical Excellence in Dermatology & Laser Medicine
              </p>
            </div>

            <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
              Dr. Radhika Sen is a renowned Dermatologist and Hair Transplant Specialist practicing in Greater Kailash, South Delhi. Having trained at AIIMS New Delhi, she brings rigorous medical diagnostic accuracy and international aesthetic precision to every consultation.
            </p>

            <p className="text-slate-600 text-sm font-medium leading-relaxed">
              Her treatment philosophy centers on <strong>Evidenced-Based Dermatology</strong> — avoiding unnecessary commercial packages or unproven treatments. Every protocol is customized based on dermoscopy examination, skin barrier health, and patient lifestyle.
            </p>

            {/* Core Medical Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-slate-900">US-FDA Approved Devices</div>
                  <div className="text-xs text-slate-500">Only safety-tested medical lasers & GFC kits</div>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-3">
                <FileText className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-slate-900">Ethical Prescription Care</div>
                  <div className="text-xs text-slate-500">Transparent guidance with no hidden add-ons</div>
                </div>
              </div>

            </div>

            {/* Memberships & Honors */}
            <div className="space-y-3 pt-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-500" />
                <span>Professional Memberships & Recognitions</span>
              </h3>

              <div className="space-y-2">
                {data.awardsAndMemberships.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={onOpenBookingModal}
                className="px-6 py-3.5 bg-sky-800 hover:bg-sky-900 text-white font-bold text-sm rounded-xl shadow-md transition-all cursor-pointer"
              >
                Schedule Direct Consultation with Dr. Radhika
              </button>
            </div>

          </div>

        </div>

        {/* Clinic Ambiance Photo Showcase */}
        <div className="mt-16 pt-12 border-t border-slate-100">
          <div className="text-center mb-8 space-y-1">
            <h3 className="text-xl font-bold text-slate-900">Inside AuraSkin Dermatology Clinic</h3>
            <p className="text-xs text-slate-500 font-medium">Sterilized, US-FDA compliant clinical procedure suites in Greater Kailash 1, Delhi</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-16/10 bg-slate-100">
              <img
                src={data.clinicPhotoUrl}
                alt="Clinic Consultation Suite"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-16/10 bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
                alt="Laser Treatment Suite"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-16/10 bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800"
                alt="Sterilized Procedure Area"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
