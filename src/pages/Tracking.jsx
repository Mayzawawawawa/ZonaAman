import React from 'react';
import { Check } from 'lucide-react';

export default function Tracking({ searchTrackId, setSearchTrackId, trackedReport }) {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
        <div className="mb-6">
          <span className="text-xs text-emerald-600 font-extrabold tracking-widest uppercase">Pages 6: Tracking Laporan</span>
          <h1 className="text-2xl font-black text-slate-900 mt-1">Status Laporan Warga</h1>
          <p className="text-slate-500 text-sm mt-1">Lacak progres aduan penegakan tata ruang geospasial.</p>
        </div>

        <div className="flex gap-2 mb-8">
          <input 
            type="text" 
            value={searchTrackId}
            onChange={(e) => setSearchTrackId(e.target.value)}
            className="flex-grow p-3 rounded-xl border border-slate-200 text-sm font-bold font-mono text-slate-700"
            placeholder="Contoh: LP-2026-001245"
          />
        </div>

        {trackedReport && trackedReport.id === searchTrackId ? (
          <div className="border border-slate-150 rounded-2xl p-6 bg-slate-50">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Nomor Berkas</span>
                <span className="text-lg font-black text-slate-900 font-mono">{trackedReport.id}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Tanggal Laporan</span>
                <span className="text-sm font-bold text-slate-800">{trackedReport.date}</span>
              </div>
            </div>

            <div className="relative pl-8 space-y-8 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              {['Diterima', 'Diverifikasi', 'Ditindaklanjuti', 'Selesai'].map((step, i) => {
                const stepList = ['Diterima', 'Diverifikasi', 'Ditindaklanjuti', 'Selesai'];
                const currentIdx = stepList.indexOf(trackedReport.status);
                const isPassed = stepList.indexOf(step) <= currentIdx;

                return (
                  <div key={i} className="relative">
                    <span className={`absolute -left-8 top-0.5 w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow ${
                      isPassed ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'
                    }`}>
                      {isPassed ? <Check className="h-3 w-3" /> : '●'}
                    </span>
                    <div>
                      <h4 className={`text-sm font-black ${isPassed ? 'text-slate-950' : 'text-slate-400'}`}>{step}</h4>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-center text-slate-400 text-xs">
            ID Laporan tidak ditemukan atau belum dicari.
          </div>
        )}
      </div>
    </div>
  );
}