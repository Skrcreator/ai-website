import React, { useState, useEffect } from 'react';
import { X, MessageSquare, Calendar, Clock, User, Phone, CheckCircle2, MapPin, Sparkles, Send } from 'lucide-react';
import { ClinicData } from '../data/clinicData';

interface WhatsAppBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: ClinicData;
  preselectedService?: string;
}

export const WhatsAppBookingModal: React.FC<WhatsAppBookingModalProps> = ({
  isOpen,
  onClose,
  data,
  preselectedService
}) => {
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [selectedService, setSelectedService] = useState(preselectedService || 'General Consultation');
  const [preferredDate, setPreferredDate] = useState('Tomorrow');
  const [customDate, setCustomDate] = useState('');
  const [preferredSlot, setPreferredSlot] = useState('Evening (04:30 PM - 08:00 PM)');
  const [patientNotes, setPatientNotes] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setSelectedService(preselectedService);
    }
  }, [preselectedService]);

  if (!isOpen) return null;

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    const dateText = preferredDate === 'Other Date' ? customDate : preferredDate;

    // Build polite WhatsApp message
    const message = `Hello ${data.clinicName} (${data.doctorName}'s Team),\n\nI would like to request an appointment:\n\n` +
      `👤 *Patient Name:* ${patientName || 'Not specified'}\n` +
      `📞 *Phone Number:* ${patientPhone || 'Not specified'}\n` +
      `🩺 *Requested Treatment:* ${selectedService}\n` +
      `📅 *Preferred Date:* ${dateText}\n` +
      `⏰ *Preferred Time Slot:* ${preferredSlot}\n` +
      `📍 *Location:* ${data.locality}, ${data.city}\n` +
      (patientNotes ? `📝 *Notes/Symptoms:* ${patientNotes}\n` : '') +
      `\nPlease confirm slot availability. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${data.whatsappNumber}?text=${encodedMessage}`;

    // Open WhatsApp in new window
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
      
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 relative my-8 max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-700 to-emerald-900 text-white p-5 sm:p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-emerald-200 hover:text-white hover:bg-emerald-800/50 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2.5 mb-1">
            <div className="p-2 bg-emerald-500/30 rounded-xl border border-emerald-400/40">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-200">
              Instant Appointment
            </span>
          </div>

          <h3 className="text-xl font-bold tracking-tight text-white">
            Book via Official WhatsApp
          </h3>
          <p className="text-emerald-100 text-xs font-medium mt-1">
            Pre-fills your consultation details so {data.doctorName}'s front desk can confirm your slot instantly.
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSendWhatsApp} className="p-5 sm:p-6 overflow-y-auto space-y-4 text-xs sm:text-sm">
          
          {/* Patient Name */}
          <div className="space-y-1">
            <label className="block font-bold text-slate-800">
              Patient Full Name <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                required
                placeholder="e.g. Rahul Sharma"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 font-medium"
              />
            </div>
          </div>

          {/* Patient Phone */}
          <div className="space-y-1">
            <label className="block font-bold text-slate-800">
              Mobile / WhatsApp Number <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="tel"
                required
                placeholder="e.g. +91 98765 43210"
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 font-medium"
              />
            </div>
          </div>

          {/* Treatment Selection */}
          <div className="space-y-1">
            <label className="block font-bold text-slate-800">
              Select Treatment / Concern
            </label>
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 font-medium"
            >
              <option value="General Skin & Hair Consultation">General Consultation (Dr. Radhika Sen)</option>
              {data.servicesList.map((service) => (
                <option key={service.id} value={service.name}>
                  {service.name} ({service.category})
                </option>
              ))}
            </select>
          </div>

          {/* Preferred Date */}
          <div className="space-y-1">
            <label className="block font-bold text-slate-800">
              Preferred Appointment Date
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['Today', 'Tomorrow', 'Other Date'].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setPreferredDate(option)}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                    preferredDate === option
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            {preferredDate === 'Other Date' && (
              <input
                type="date"
                required
                value={customDate}
                onChange={(e) => setCustomDate(e.target.value)}
                className="w-full mt-2 px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
              />
            )}
          </div>

          {/* Preferred Time Slot */}
          <div className="space-y-1">
            <label className="block font-bold text-slate-800">
              Preferred Time Slot
            </label>
            <select
              value={preferredSlot}
              onChange={(e) => setPreferredSlot(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 font-medium"
            >
              <option value="Morning Session (10:00 AM - 01:30 PM)">Morning Session (10:00 AM - 01:30 PM)</option>
              <option value="Evening Session (04:30 PM - 08:00 PM)">Evening Session (04:30 PM - 08:00 PM)</option>
              <option value="Sunday Session (11:00 AM - 02:00 PM)">Sunday Session (11:00 AM - 02:00 PM)</option>
            </select>
          </div>

          {/* Optional Notes */}
          <div className="space-y-1">
            <label className="block font-bold text-slate-800">
              Additional Symptoms / Notes (Optional)
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Seeking consultation for acne scars and skin routine..."
              value={patientNotes}
              onChange={(e) => setPatientNotes(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 font-medium"
            />
          </div>

          {/* Consultation Fee Note */}
          <div className="p-3 bg-slate-100 rounded-xl text-[11px] text-slate-600 font-medium flex items-center justify-between">
            <span>First Visit Fee: <strong className="text-slate-900">{data.consultationFee.split('|')[0]}</strong></span>
            <span className="text-emerald-700 font-bold">14-Day Follow-Up Covered</span>
          </div>

          {/* Submit Action */}
          <button
            type="submit"
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base rounded-2xl shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Open WhatsApp & Send Booking Request</span>
          </button>

          <p className="text-[11px] text-slate-400 text-center font-medium">
            🔒 Opens official WhatsApp chat directly with +{data.whatsappNumber}. No spam guaranteed.
          </p>

        </form>

      </div>

    </div>
  );
};
