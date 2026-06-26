import React from 'react';
import { Search, MapPin, Store, ShoppingCart, ShieldCheck, ShieldAlert, TrendingUp, Map as MapIcon } from 'lucide-react';
import { chartData } from '../data/mockData';

export default function Dashboard({ statistics, searchQuery, setSearchQuery, setActiveTab }) {
  return (
    <div>
      <div className="relative bg-blue-950 overflow-hidden text-white">
        <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" width="100%" height="100%">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 text-xs font-semibold tracking-widest uppercase mb-6 border border-emerald-500/20">
            <MapPin className="h-3 w-3" />
            Sistem Geospasial Nasional Terverifikasi
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4">
            ZONA<span className="text-emerald-400">AMAN</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 font-normal leading-relaxed">
            Sistem Informasi Geospasial Zona Lindung Pasar Tradisional. <br className="hidden md:block" />
            Memantau intervensi ritel modern, menganalisis jarak kepatuhan, serta menjamin hak pasar rakyat secara transparan.
          </p>

          {/* Cari Kota / Kabupaten */}
          <div className="max-w-2xl mx-auto relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-6 w-6 text-slate-400 group-focus-within:text-emerald-400 transition-colors" />
            </div>
            <input
              type="text"
              className="block w-full pl-12 pr-4 py-4 rounded-2xl border-0 ring-1 ring-inset ring-white/10 bg-white/5 backdrop-blur text-white placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-emerald-400 focus:bg-white focus:text-slate-900 focus:placeholder:text-slate-400 sm:text-lg transition-all shadow-xl"
              placeholder="Cari Kota / Kabupaten..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button 
              onClick={() => {
                setActiveTab('Peta Zonasi');
                setSearchQuery('');
              }}
              className="absolute inset-y-2 right-2 px-6 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-xl transition-colors shadow-sm text-sm"
            >
              Cari
            </button>
          </div>
        </div>
      </div>

      {/* Grid Indikator Dashboard */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 -mt-24 relative z-10">
          
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Pasar</h3>
              <div className="bg-blue-50 text-blue-600 p-2.5 rounded-xl">
                <Store className="h-5 w-5" />
              </div>
            </div>
            <p className="text-3xl font-black text-slate-900">{statistics.totalPasar.toLocaleString()}</p>
            <p className="text-xs text-emerald-600 font-semibold mt-1">Terdata Aktif Nasional</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Minimarket</h3>
              <div className="bg-indigo-50 text-indigo-600 p-2.5 rounded-xl">
                <ShoppingCart className="h-5 w-5" />
              </div>
            </div>
            <p className="text-3xl font-black text-slate-900">{statistics.totalMinimarket.toLocaleString()}</p>
            <p className="text-xs text-indigo-600 font-semibold mt-1">Grosir & Ritel Waralaba</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Zona Patuh</h3>
              <div className="bg-emerald-50 text-emerald-600 p-2.5 rounded-xl">
                <ShieldCheck className="h-5 w-5" />
              </div>
            </div>
            <p className="text-3xl font-black text-emerald-600">{statistics.totalPatuh.toLocaleString()}</p>
            <p className="text-xs text-slate-400 mt-1">Sesuai Perpres Tata Ruang</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Pelanggar</h3>
              <div className="bg-rose-50 text-rose-600 p-2.5 rounded-xl">
                <ShieldAlert className="h-5 w-5" />
              </div>
            </div>
            <p className="text-3xl font-black text-rose-600">{statistics.totalPelanggaran.toLocaleString()}</p>
            <p className="text-xs text-rose-500 font-semibold mt-1">Di dalam jarak lindung</p>
          </div>
        </div>

        {/* Grafik Kepatuhan Nasional */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm mb-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-emerald-500" />
                Grafik Tren Kepatuhan Nasional
              </h2>
              <p className="text-sm text-slate-500 mt-1">Persentase kepatuhan zonasi ritel modern terhadap wilayah lindung (6 Bulan Terakhir)</p>
            </div>
            <span className="bg-emerald-50 text-emerald-800 text-xs px-3.5 py-1.5 rounded-full font-bold">Nasional Rata-rata: 83.8%</span>
          </div>

          <div className="relative h-64 flex items-end gap-3 sm:gap-6 lg:gap-10 w-full pt-10">
            <div className="absolute left-0 top-0 bottom-8 w-12 flex flex-col justify-between text-xs text-slate-400 font-bold border-r border-slate-100 pr-2">
              <span>100%</span>
              <span>75%</span>
              <span>50%</span>
              <span>25%</span>
              <span>0%</span>
            </div>

            <div className="flex-1 flex items-end justify-between ml-14 border-b border-slate-200 pb-2 h-full">
              {chartData.map((data, idx) => (
                <div key={idx} className="flex flex-col items-center group w-1/6">
                  <div className="relative flex justify-center w-full h-full items-end">
                    <div className="opacity-0 group-hover:opacity-100 absolute -top-10 bg-slate-900 text-white text-[11px] font-bold py-1 px-2 rounded-lg transition-opacity duration-200 pointer-events-none whitespace-nowrap z-20">
                      {data.value}% Kepatuhan
                    </div>
                    <div 
                      className={`w-10 sm:w-16 rounded-t-lg transition-all duration-500 relative ${
                        idx === chartData.length - 1 ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-blue-900/10 group-hover:bg-blue-900/20'
                      }`}
                      style={{ height: `${data.value}%` }}
                    ></div>
                  </div>
                  <span className="mt-4 text-xs font-bold text-slate-500 group-hover:text-slate-900 transition-colors uppercase tracking-wider">{data.month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center justify-center p-8 bg-slate-900 rounded-3xl text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <h3 className="text-2xl font-black mb-2 relative z-10">Visualisasikan Data Geospasial Secara Instan</h3>
          <p className="text-slate-400 text-sm max-w-lg mb-6 relative z-10">Akses pemetaan radius buffer nasional terpusat dengan data interaktif pasar rakyat serta status ketaatan.</p>
          <button 
            onClick={() => setActiveTab('Peta Zonasi')}
            className="group bg-emerald-400 text-slate-950 font-extrabold px-8 py-4 rounded-2xl flex items-center gap-2 hover:bg-emerald-300 transition-all shadow-lg hover:shadow-emerald-500/20 active:scale-95"
          >
            <MapIcon className="h-5 w-5" />
            Lihat Peta Nasional Interaktif
          </button>
        </div>
      </div>
    </div>
  );
}