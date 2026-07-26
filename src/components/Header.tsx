import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, MapPin, Clock, Star, Edit3, Menu, X, ShieldCheck } from 'lucide-react';
import { ClinicData } from '../data/clinicData';
import { getClinicStatus } from '../utils/timeUtils';

interface HeaderProps {
  data: ClinicData;
  onOpenBookingModal: (serviceName?: string) => void;
  onOpenConfigurator: () => void;
}

export const Header: React.FC<HeaderProps> = ({ data, onOpenBookingModal, onOpenConfigurator }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [status, setStatus] = useState(getClinicStatus(data.operatingHours));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Update status every minute
    const interval = setInterval(() => {
      setStatus(getClinicStatus(data.operatingHours));
    }, 60000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, [data.operatingHours]);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About Doctor', href: '#doctor' },
    { name: 'Google Reviews', href: '#reviews' },
    { name: 'Results', href: '#results' },
    { name: 'Location & Map', href: '#location' },
    { name: 'FAQs', href: '#faqs' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-200">
      {/* Top Banner Bar */}
      <div className="bg-slate-900 text-slate-100 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          
          {/* Status & Location Info */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-medium ${
              status.isOpen ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${status.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></span>
              {status.statusText}
            </span>
            
            <span className="text-slate-400 hidden sm:inline">•</span>
            
            <span className="flex items-center gap-1 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-sky-400" />
              <span>{status.subText}</span>
            </span>

            <span className="text-slate-400 hidden md:inline">•</span>

            <span className="hidden md:flex items-center gap-1 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-rose-400" />
              <span>{data.locality}, {data.city}</span>
            </span>
          </div>

          {/* Direct Actions & Data Configurator Trigger */}
          <div className="flex items-center gap-3">
            <a 
              href={`tel:${data.contactNumber.replace(/[^0-9+]/g, '')}`} 
              className="flex items-center gap-1.5 text-slate-200 hover:text-sky-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-sky-400" />
              <span className="font-semibold">{data.contactNumber}</span>
            </a>

            <button
              onClick={onOpenConfigurator}
              className="flex items-center gap-1 px-2.5 py-1 bg-sky-950/80 hover:bg-sky-900 text-sky-300 border border-sky-700/50 rounded-md transition-colors font-medium text-xs shadow-sm cursor-pointer"
              title="Edit Doctor & Google Maps Data Live"
            >
              <Edit3 className="w-3.5 h-3.5 text-sky-400" />
              <span className="hidden sm:inline">Edit Maps Data</span>
            </button>
          </div>

        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`w-full bg-white transition-all duration-200 ${
        isScrolled ? 'shadow-md py-3 border-b border-slate-100' : 'py-4 border-b border-slate-100'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          
          {/* Clinic Brand & Doctor Credential */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-sky-800 flex items-center justify-center text-white font-bold text-xl shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
              A
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-lg tracking-tight leading-tight">
                  {data.clinicName}
                </span>
                {data.aiimsAlumni && (
                  <span className="hidden lg:inline-flex items-center gap-0.5 text-[10px] bg-sky-50 text-sky-700 font-semibold px-2 py-0.5 rounded border border-sky-200">
                    <ShieldCheck className="w-3 h-3 text-sky-600" />
                    AIIMS
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 font-medium">
                {data.doctorName} <span className="text-slate-300">|</span> <span className="text-sky-700">{data.degrees.split('(')[0]}</span>
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-sky-700 transition-colors py-1"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Google Maps Trust Badge & Primary CTA */}
          <div className="hidden sm:flex items-center gap-3">
            
            {/* Google Rating Chip */}
            <a 
              href={data.googleMapsListingUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden xl:flex items-center gap-2 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors group cursor-pointer"
              title="View on Google Maps"
            >
              <div className="w-5 h-5 flex items-center justify-center font-bold text-xs text-slate-700 bg-white rounded border border-slate-200 shadow-2xs">
                G
              </div>
              <div className="text-left leading-tight">
                <div className="flex items-center gap-1 text-xs font-bold text-slate-800">
                  <span>{data.googleRating}</span>
                  <div className="flex text-amber-400">
                    <Star className="w-3 h-3 fill-current" />
                  </div>
                </div>
                <span className="text-[10px] text-slate-500">{data.totalReviews.toLocaleString()} reviews</span>
              </div>
            </a>

            {/* WhatsApp Booking CTA */}
            <button
              onClick={() => onOpenBookingModal()}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-md shadow-emerald-600/20 hover:shadow-emerald-600/30 transition-all cursor-pointer transform active:scale-95"
            >
              <MessageSquare className="w-4 h-4 fill-white/20" />
              <span>Book via WhatsApp</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 px-4 pt-3 pb-6 space-y-3 mt-2 shadow-lg">
            
            {/* Mobile Google Rating */}
            <a
              href={data.googleMapsListingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200"
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-white rounded border border-slate-200 flex items-center justify-center text-xs font-bold">
                  G
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-900">{data.googleRating} ★ Google Rating</span>
                  <p className="text-[11px] text-slate-500">Based on {data.totalReviews.toLocaleString()} verified patient reviews</p>
                </div>
              </div>
              <span className="text-xs text-sky-600 font-semibold">View Maps &rarr;</span>
            </a>

            {/* Links */}
            <div className="grid grid-cols-2 gap-2 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Mobile Actions */}
            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBookingModal();
                }}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Book Appointment via WhatsApp</span>
              </button>

              <a
                href={`tel:${data.contactNumber.replace(/[^0-9+]/g, '')}`}
                className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm rounded-xl flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-sky-700" />
                <span>Call Clinic ({data.contactNumber})</span>
              </a>
            </div>

          </div>
        )}
      </nav>
    </header>
  );
};
