import React from 'react';
import { Database, FileSpreadsheet, Download } from 'lucide-react';

export default function OpenData({ handleDownload }) {
  const datasets = [
    { title: 'Dataset Pasar Tradisional Nasional', name: 'Dataset Pasar' },
    { title: 'Dataset Ritel Modern (Minimarket)', name: 'Dataset Minimarket' },
    { title: 'Dataset Pelanggaran Zonasi Geospasial', name: 'Dataset Pelanggaran' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
        <div className="mb-6 flex justify-between items-start flex-wrap gap-4">
          <div>
            <span className="text-xs text-emerald-600 font-extrabold tracking-widest uppercase">Pages 7: OpenData</span>
            <h1 className="text-2xl font-black text-slate-900 mt-1">Open Data Portal ZonaAman</h1>
            <p className="text-slate-500 text-sm mt-1">Akses data geospasial terverifikasi secara bebas demi keterbukaan info niaga daerah.</p>
          </div>
        </div>

        <div className="space-y-6 pt-4">
          {datasets.map((ds, index) => (
            <div key={index} className="p-6 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-blue-300 transition-colors">
              <div>
                <h3 className="font-bold text-slate-900 text-base">{ds.title}</h3>
                <p className="text-xs text-slate-500 mt-1">Data koordinat spasial lengkap dengan atribut status verifikasi nasional.</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button 
                  onClick={() => handleDownload(ds.name, 'CSV')}
                  className="bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold px-4 py-2.5 rounded-lg border border-slate-200 flex items-center gap-1.5"
                >
                  <FileSpreadsheet className="h-4 w-4 text-emerald-600" /> CSV
                </button>
                <button 
                  onClick={() => handleDownload(ds.name, 'GeoJSON')}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-lg flex items-center gap-1.5"
                >
                  <Download className="h-4 w-4 text-emerald-400" /> GeoJSON
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}