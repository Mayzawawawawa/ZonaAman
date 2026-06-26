import React from 'react';
import { Sliders, ShieldAlert, FileText, Clock, Info, ArrowRight } from 'lucide-react';
import { initialPasarData } from '../data/mockData';

export default function AdminPanel({ 
  adminSubTab, setAdminSubTab, 
  bufferRadius, setBufferRadius, 
  statistics, calculatedMinimarkets, 
  trackedReport, setTrackedReport, 
  setActiveTab 
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col gap-8">
        
        {/* Banner */}
        <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl border border-slate-800">
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <span className="text-xs text-amber-400 font-extrabold tracking-widest uppercase">KEMENTERIAN PERDAGANGAN & GEOSPATIAL</span>
              <h1 className="text-3xl font-black tracking-tight mt-1">ADMIN ZONAAMAN CONTROL ROOM</h1>
              <p className="text-slate-400 text-sm mt-2 max-w-2xl">Manajemen sistem informasi geospasial zona lindung.</p>
            </div>
            <div className="bg-slate-800 p-4 rounded-2xl text-right">
              <span className="text-xs text-slate-400 font-medium">Radius Regulasi Aktif:</span>
              <span className="text-3xl font-extrabold text-amber-400 block">{(bufferRadius / 1000).toFixed(1)} km</span>
            </div>
          </div>
        </div>

        {/* Status Sub-Tab Rendering */}
        {adminSubTab === 'Dashboard' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-4">
              <Sliders className="h-5 w-5 text-amber-500" /> Pengawasan Sistem Realtime
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-slate-50 p-6 rounded-xl border">
                <h3 className="font-bold text-slate-800 text-base mb-4">Batas Radius Geospasial Nasional</h3>
                <input 
                  type="range" min="500" max="3000" step="100"
                  value={bufferRadius} 
                  onChange={(e) => setBufferRadius(parseInt(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-200 rounded-lg"
                />
                <span className="text-sm font-bold text-slate-700 block mt-2">Radius: {bufferRadius} meter</span>
              </div>
              <div className="bg-blue-900 p-6 rounded-xl text-white flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-emerald-400 text-lg">Peta Zonasi Interaktif</h3>
                  <p className="text-xs text-blue-200 mt-2">Lihat simulasi spasial langsung di peta.</p>
                </div>
                <button 
                  onClick={() => setActiveTab('Peta Zonasi')}
                  className="mt-4 bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-bold px-4 py-2 rounded-lg"
                >
                  Buka Peta
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab Data Pasar */}
        {adminSubTab === 'Data Pasar' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Database Pasar Tradisional (Surabaya)</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs uppercase font-extrabold border-b">
                    <th className="py-3 px-4">Nama Pasar</th>
                    <th className="py-3 px-4">Komoditas</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="text-xs divide-y divide-slate-100">
                  {initialPasarData.map(p => (
                    <tr key={p.id}>
                      <td className="py-3.5 px-4 font-bold">{p.name}</td>
                      <td className="py-3.5 px-4">{p.komoditas}</td>
                      <td className="py-3.5 px-4 text-emerald-600 font-bold">{p.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
