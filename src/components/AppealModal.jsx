import React from 'react';
import { X, CheckCircle } from 'lucide-react';

export default function AppealModal({ 
  showAppealModal, 
  setShowAppealModal, 
  selectedMinimarket, 
  appealReason, 
  setAppealReason, 
  appealSuccess, 
  handleAppealSubmit 
}) {
  if (!showAppealModal) return null;

  return (
    <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-8 border border-slate-200 shadow-2xl relative">
        <button 
          onClick={() => setShowAppealModal(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100"
        >
          <X className="h-5 w-5" />
        </button>

        {appealSuccess ? (
          <div className="text-center py-6">
            <CheckCircle className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-950">Banding Berhasil Diajukan!</h3>
            <p className="text-xs text-slate-500 mt-2">Dinas terkait akan melakukan koordinasi visual tata ruang terhadap berkas bangunan Anda.</p>
          </div>
        ) : (
          <form onSubmit={handleAppealSubmit} className="space-y-4">
            <div>
              <span className="text-[10px] uppercase font-extrabold tracking-widest text-amber-600 block">Formulir Sanggahan Ritel</span>
              <h3 className="text-xl font-black text-slate-950 mt-1">Ajukan Banding Zonasi</h3>
              <p className="text-xs text-slate-400 mt-1">Lokasi target banding: <strong>{selectedMinimarket?.name}</strong></p>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 uppercase block tracking-wide">Nomor Izin Usaha Terbit (IUTM)</label>
              <input 
                type="text" 
                required 
                className="w-full mt-1.5 p-3 rounded-xl border border-slate-200 text-sm font-semibold" 
                placeholder="Contoh: IUTM-503.Ritel/436.7.5/2012"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 uppercase block tracking-wide">Argumen Keberatan / Alasan Banding</label>
              <textarea 
                rows="4" 
                required 
                value={appealReason}
                onChange={(e) => setAppealReason(e.target.value)}
                className="w-full mt-1.5 p-3 rounded-xl border border-slate-200 text-sm font-semibold" 
                placeholder="Tuliskan argumen hukum, dispensasi, atau kekeliruan ukur jarak linier..."
              ></textarea>
            </div>

            <div className="flex gap-2 pt-2">
              <button 
                type="button" 
                onClick={() => setShowAppealModal(false)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-3"
              >
                Batal
              </button>
              <button 
                type="submit" 
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-3"
              >
                Kirim Berkas Banding
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}