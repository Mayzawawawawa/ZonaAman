import React from 'react';
import { BarChart3, ShieldCheck, TrendingUp, AlertTriangle } from 'lucide-react';

export default function Analitik() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col gap-8">
        <div>
          <span className="text-xs text-emerald-600 font-extrabold tracking-widest uppercase">Pages 4: Dashboard Analitik</span>
          <h1 className="text-3xl font-black text-slate-900 mt-1">Dashboard Analitik Nasional</h1>
          <p className="text-slate-500 text-sm mt-1">Laporan analitis intervensi ritel modern dan kerawanan pelanggaran geospasial.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Pelanggaran per Provinsi */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-rose-500" /> Pelanggaran per Provinsi
            </h2>
            <div className="space-y-4 pt-2">
              {[
                { prov: 'DKI Jakarta', count: 1840, pct: 90 },
                { prov: 'Jawa Barat', count: 1210, pct: 75 },
                { prov: 'Jawa Timur', count: 1024, pct: 60 },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                    <span>{item.prov}</span>
                    <span>{item.count.toLocaleString()} Ritel</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-rose-500 h-full" style={{ width: `${item.pct}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Kepatuhan Nasional */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-500" /> Kepatuhan Nasional
            </h2>
            <div className="flex items-center justify-around py-6">
              <div className="text-center">
                <span className="text-4xl font-black text-emerald-600">83.8%</span>
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mt-1">Ritel Patuh</p>
              </div>
              <div className="text-slate-500 text-xs space-y-1">
                <p>● Zona Patuh: 83.8%</p>
                <p>● Dalam Proses: 11.2%</p>
                <p>● Pelanggaran: 5.0%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Heatmap Wilayah Rawan */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-500" /> Heatmap Wilayah Rawan Pelanggaran Spasial
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-red-50 border border-red-200 p-5 rounded-xl text-center">
              <span className="text-xs font-extrabold bg-rose-600 text-white px-2 py-0.5 rounded uppercase">Bahaya</span>
              <h3 className="font-bold text-slate-900 mt-2">Kota Surabaya</h3>
              <p className="text-xs text-slate-500 mt-1">42 Pelanggaran</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 p-5 rounded-xl text-center">
              <span className="text-xs font-extrabold bg-amber-500 text-slate-950 px-2 py-0.5 rounded uppercase">Sedang</span>
              <h3 className="font-bold text-slate-900 mt-2">Kota Malang</h3>
              <p className="text-xs text-slate-500 mt-1">15 Pelanggaran</p>
            </div>
            <div className="bg-blue-50 border border-blue-200 p-5 rounded-xl text-center">
              <span className="text-xs font-extrabold bg-blue-600 text-white px-2 py-0.5 rounded uppercase">Aman</span>
              <h3 className="font-bold text-slate-900 mt-2">Kabupaten Pacitan</h3>
              <p className="text-xs text-slate-500 mt-1">0 Pelanggaran</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}