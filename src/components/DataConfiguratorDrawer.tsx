import React, { useState } from 'react';
import { X, Edit3, Check, RefreshCw, Code, Copy, CheckCircle2, Sparkles } from 'lucide-react';
import { ClinicData } from '../data/clinicData';

interface DataConfiguratorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  data: ClinicData;
  onUpdateData: (newData: ClinicData) => void;
  onResetData: () => void;
}

export const DataConfiguratorDrawer: React.FC<DataConfiguratorDrawerProps> = ({
  isOpen,
  onClose,
  data,
  onUpdateData,
  onResetData
}) => {
  const [activeTab, setActiveTab] = useState<'form' | 'json'>('form');
  const [jsonString, setJsonString] = useState(JSON.stringify(data, null, 2));
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleFieldChange = (field: keyof ClinicData, value: any) => {
    const updated = { ...data, [field]: value };
    onUpdateData(updated);
    setJsonString(JSON.stringify(updated, null, 2));
  };

  const handleJsonApply = () => {
    try {
      const parsed = JSON.parse(jsonString);
      onUpdateData(parsed);
      setJsonError(null);
    } catch (err: any) {
      setJsonError(err.message || 'Invalid JSON format');
    }
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-2xs animate-fade-in">
      
      <div className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col border-l border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-sky-600 rounded-lg">
              <Edit3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-base">Google Maps Live Data Configurator</h3>
              <p className="text-xs text-slate-400">Edit `clinicData` live to test any Doctor or Maps profile</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Toggle */}
        <div className="flex items-center justify-between px-5 py-3 bg-slate-100 border-b border-slate-200 text-xs font-bold">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('form')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                activeTab === 'form' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Quick Form Controls
            </button>
            <button
              onClick={() => {
                setJsonString(JSON.stringify(data, null, 2));
                setActiveTab('json');
              }}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                activeTab === 'json' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Full JSON Structure
            </button>
          </div>

          <button
            onClick={onResetData}
            className="text-rose-600 hover:text-rose-700 flex items-center gap-1 font-semibold cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Default</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4 text-xs">
          
          {activeTab === 'form' ? (
            <div className="space-y-4">
              
              <div className="p-3 bg-sky-50 border border-sky-200 rounded-xl text-sky-900 space-y-1">
                <div className="font-bold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                  <span>Instant Data Sync:</span>
                </div>
                <p>
                  Modifying these fields updates the Hero, Header, Google Rating badges, Reviews section, and WhatsApp links in real time across the entire landing page.
                </p>
              </div>

              {/* Form Fields */}
              <div className="space-y-3">
                
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Clinic Name</label>
                  <input
                    type="text"
                    value={data.clinicName}
                    onChange={(e) => handleFieldChange('clinicName', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Doctor Name</label>
                  <input
                    type="text"
                    value={data.doctorName}
                    onChange={(e) => handleFieldChange('doctorName', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Degrees / Qualifications</label>
                  <input
                    type="text"
                    value={data.degrees}
                    onChange={(e) => handleFieldChange('degrees', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Google Rating (★)</label>
                    <input
                      type="number"
                      step="0.1"
                      min="1"
                      max="5"
                      value={data.googleRating}
                      onChange={(e) => handleFieldChange('googleRating', parseFloat(e.target.value) || 4.9)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-bold text-amber-600"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Total Google Reviews</label>
                    <input
                      type="number"
                      value={data.totalReviews}
                      onChange={(e) => handleFieldChange('totalReviews', parseInt(e.target.value, 10) || 1200)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-bold text-slate-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Contact Number</label>
                    <input
                      type="text"
                      value={data.contactNumber}
                      onChange={(e) => handleFieldChange('contactNumber', e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-medium"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">WhatsApp Digits</label>
                    <input
                      type="text"
                      value={data.whatsappNumber}
                      onChange={(e) => handleFieldChange('whatsappNumber', e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-medium text-emerald-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Locality & City</label>
                  <input
                    type="text"
                    value={`${data.locality}, ${data.city}`}
                    onChange={(e) => handleFieldChange('locality', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Full Address</label>
                  <textarea
                    rows={2}
                    value={data.clinicAddress}
                    onChange={(e) => handleFieldChange('clinicAddress', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Consultation Fee Text</label>
                  <input
                    type="text"
                    value={data.consultationFee}
                    onChange={(e) => handleFieldChange('consultationFee', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-medium"
                  />
                </div>

              </div>

            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-700">Editable JSON Structure</span>
                <button
                  onClick={handleCopyJson}
                  className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md font-semibold flex items-center gap-1"
                >
                  {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy JSON'}</span>
                </button>
              </div>

              <textarea
                rows={20}
                value={jsonString}
                onChange={(e) => setJsonString(e.target.value)}
                className="w-full p-3 font-mono text-[11px] bg-slate-900 text-emerald-400 rounded-xl border border-slate-800 focus:outline-none leading-relaxed"
              />

              {jsonError && (
                <div className="p-2.5 bg-rose-50 text-rose-700 border border-rose-200 rounded-lg text-xs font-semibold">
                  ⚠️ Error: {jsonError}
                </div>
              )}

              <button
                onClick={handleJsonApply}
                className="w-full py-2.5 bg-sky-700 hover:bg-sky-800 text-white font-bold rounded-xl shadow-md transition-colors"
              >
                Apply Custom JSON to UI
              </button>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-center">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-colors"
          >
            Done & Save View
          </button>
        </div>

      </div>

    </div>
  );
};
