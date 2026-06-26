import React from 'react';
import { Send, MapPin, ShoppingCart, CheckCircle } from 'lucide-react';

export default function LaporanWarga({ 
  citizenReport, setCitizenReport, 
  reportSuccess, setReportSuccess, 
  createdReportId, handleReportSubmit, simulateGPS 
}) {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
        <div className="mb-6">
          <span className="text-xs text-emerald-600 font-extrabold tracking-widest uppercase">Pages 5: Laporan Warga</span>
          <h1 className="text-2xl font-black text-slate-900 mt-1">Laporan Dugaan Pelanggaran</h1>
          <p className="text-slate-500 text-sm mt-1">Sampaikan aduan jika Anda menemukan minimarket baru yang melanggar batas zona lindung pasar tradisional.</p>
        </div>

        {reportSuccess ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center text-emerald-900">
            <CheckCircle className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold">Laporan Berhasil Terkirim!</h3>
            <div className="bg-white p-4 rounded-xl border border-emerald-100 max-w-sm mx-auto mt-4">
              <span className="text-xs text-slate-400 font-bold block">ID Tracking Laporan:</span>
              <span className="text-lg font-black text-slate-950 block tracking-wider">{createdReportId}</span>
            </div>
            <button 
              onClick={() => setReportSuccess(false)}
              className="mt-6 bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-emerald-700"
            >
              Buat Laporan Baru
            </button>
          </div>
        ) : (
          <form onSubmit={handleReportSubmit} className="space-y-6">
            <div>
              <label className="text-xs font-bold uppercase text-slate-600">Nama Pelapor</label>
              <input 
                type="text" required
                value={citizenReport.name}
                onChange={(e) => setCitizenReport({ ...citizenReport, name: e.target.value })}
                className="w-full mt-1.5 p-3 rounded-xl border border-slate-200 text-sm font-semibold"
                placeholder="Masukkan nama lengkap"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-slate-600">Email</label>
              <input 
                type="email" required
                value={citizenReport.email}
                onChange={(e) => setCitizenReport({ ...citizenReport, email: e.target.value })}
                className="w-full mt-1.5 p-3 rounded-xl border border-slate-200 text-sm font-semibold"
                placeholder="contoh@alamat.com"
              />
            </div>
            <div>
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold uppercase text-slate-600">Lokasi / GPS</label>
                <button 
                  type="button" onClick={simulateGPS}
                  className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded"
                >
                  Auto GPS
                </button>
              </div>
              <input 
                type="text" required
                value={citizenReport.gps}
                onChange={(e) => setCitizenReport({ ...citizenReport, gps: e.target.value })}
                className="w-full mt-1.5 p-3 rounded-xl border border-slate-200 text-sm font-semibold font-mono"
                placeholder="Koordinat spasial"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-slate-600">Upload Foto Pelanggaran</label>
              <div className="mt-1.5 border-2 border-dashed border-slate-200 rounded-xl p-6 text-center cursor-pointer">
                <ShoppingCart className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                <span className="text-xs text-slate-600 block">Pilih file bukti</span>
              </div>
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-slate-600">Deskripsi Singkat</label>
              <textarea 
                rows="4" required
                value={citizenReport.description}
                onChange={(e) => setCitizenReport({ ...citizenReport, description: e.target.value })}
                className="w-full mt-1.5 p-3 rounded-xl border border-slate-200 text-sm font-semibold"
                placeholder="Deskripsikan lokasi dan situasi..."
              />
            </div>
            <button 
              type="submit" 
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-4 rounded-xl flex items-center justify-center gap-2"
            >
              <Send className="h-4 w-4 text-emerald-400" /> Kirim Laporan Pengaduan
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
