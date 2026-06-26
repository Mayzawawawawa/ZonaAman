import React from 'react';
import { Filter, Info, MapPin, Store, ShoppingCart, CheckCircle, ShieldAlert } from 'lucide-react';
import { initialPasarData } from '../data/mockData';

export default function PetaZonasi({ 
  filterProvinsi, setFilterProvinsi, 
  filterKabupaten, setFilterKabupaten, 
  filterStatus, setFilterStatus, 
  bufferRadius, setBufferRadius, 
  calculatedMinimarkets, 
  selectedMinimarket, setSelectedMinimarket, 
  setShowAppealModal 
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar Filter Control */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col gap-6">
          <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
            <Filter className="h-5 w-5 text-blue-900" />
            <h2 className="text-lg font-bold text-slate-900">Sidebar Filter Zonasi</h2>
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-bold uppercase text-slate-500 tracking-wider">Provinsi</label>
              <select 
                value={filterProvinsi} 
                onChange={(e) => setFilterProvinsi(e.target.value)}
                className="w-full mt-1.5 p-3 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 bg-slate-50 cursor-pointer"
              >
                <option>Jawa Timur</option>
                <option>Jawa Barat</option>
                <option>DKI Jakarta</option>
                <option>Jawa Tengah</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-slate-500 tracking-wider">Kabupaten / Kota</label>
              <select 
                value={filterKabupaten} 
                onChange={(e) => setFilterKabupaten(e.target.value)}
                className="w-full mt-1.5 p-3 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 bg-slate-50 cursor-pointer"
              >
                <option>Kota Surabaya</option>
                <option>Kabupaten Sidoarjo</option>
                <option>Kabupaten Gresik</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-slate-500 tracking-wider">Status Zonasi</label>
              <select 
                value={filterStatus} 
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full mt-1.5 p-3 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 bg-slate-50 cursor-pointer"
              >
                <option value="Semua">Semua Status</option>
                <option value="PATUH">PATUH (Sesuai Aturan)</option>
                <option value="DALAM PROSES">DALAM PROSES (Ambang Batas)</option>
                <option value="PELANGGARAN">PELANGGARAN (Di Dalam Jarak Lindung)</option>
              </select>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold uppercase text-slate-500 tracking-wider mb-1">
                <span>Radius Batas Zona</span>
                <span className="text-blue-900 font-extrabold">{(bufferRadius / 1000).toFixed(1)} km</span>
              </div>
              <input 
                type="range" 
                min="500" 
                max="3000" 
                step="100"
                value={bufferRadius} 
                onChange={(e) => setBufferRadius(parseInt(e.target.value))}
                className="w-full accent-emerald-500 h-2 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Legenda Peta */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-150 flex flex-col gap-3">
            <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-widest">Legenda Peta</h3>
            <div className="flex items-center gap-2.5 text-xs font-bold text-slate-600">
              <span className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center text-[8px] text-white font-bold shadow border border-emerald-600">●</span>
              <span>Pasar Tradisional</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-bold text-slate-600">
              <span className="w-4 h-4 bg-emerald-500 rounded flex items-center justify-center text-[10px] text-white font-bold shadow border border-emerald-600">■</span>
              <span>Minimarket Patuh</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-bold text-slate-600">
              <span className="w-4 h-4 bg-amber-500 rounded flex items-center justify-center text-[10px] text-white font-bold shadow border border-amber-600">■</span>
              <span>Dalam Proses</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-bold text-slate-600">
              <span className="w-4 h-4 bg-rose-500 rounded flex items-center justify-center text-[10px] text-white font-bold shadow border border-rose-600">■</span>
              <span>Pelanggaran</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-bold text-slate-600">
              <span className="w-4 h-4 rounded-full border-2 border-dashed border-rose-500 bg-rose-500/10"></span>
              <span>Buffer Zone (Zonasi Merah)</span>
            </div>
          </div>
        </div>

        {/* Canvas Peta */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col relative h-[500px]">
            <div className="flex-grow bg-slate-950 relative overflow-hidden flex items-center justify-center p-4">
              <div className="absolute inset-0 opacity-15 pointer-events-none">
                <svg className="h-full w-full">
                  <pattern id="mapGrid" width="60" height="60" patternUnits="userSpaceOnUse">
                    <path d="M 60 0 L 0 0 0 60" fill="none" stroke="emerald" strokeWidth="0.5"/>
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#mapGrid)" />
                </svg>
              </div>

              <div className="relative w-full h-full max-w-xl max-h-[440px]">
                {/* Draw Buffer Circles */}
                {initialPasarData.map(p => {
                  const visualRadius = (bufferRadius / 1000) * 80;
                  return (
                    <div
                      key={`buf-${p.id}`}
                      className="absolute rounded-full border-2 border-dashed border-rose-500/60 bg-rose-500/10 transition-all duration-300 pointer-events-none -translate-x-1/2 -translate-y-1/2"
                      style={{
                        left: `${p.lat}px`,
                        top: `${p.lng}px`,
                        width: `${visualRadius * 2}px`,
                        height: `${visualRadius * 2}px`,
                      }}
                    />
                  );
                })}

                {/* Draw Pasar Markers */}
                {initialPasarData.map(p => (
                  <div
                    key={`psr-${p.id}`}
                    className="absolute cursor-pointer -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${p.lat}px`, top: `${p.lng}px` }}
                  >
                    <div className="w-10 h-10 rounded-full bg-emerald-500 border-2 border-white shadow-lg flex items-center justify-center text-white animate-bounce">
                      <Store className="h-5 w-5" />
                    </div>
                  </div>
                ))}

                {/* Draw Minimarket Markers */}
                {calculatedMinimarkets
                  .filter(m => filterStatus === 'Semua' || m.status === filterStatus)
                  .map(m => {
                    let bg = m.status === 'PELANGGARAN' ? 'bg-rose-500' : m.status === 'DALAM PROSES' ? 'bg-amber-500' : 'bg-emerald-500';
                    const isSelected = selectedMinimarket?.id === m.id;
                    return (
                      <div
                        key={`mm-${m.id}`}
                        onClick={() => setSelectedMinimarket(m)}
                        className={`absolute cursor-pointer -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${isSelected ? 'z-40 scale-125' : 'z-20'}`}
                        style={{ left: `${m.lat}px`, top: `${m.lng}px` }}
                      >
                        <div className={`w-8 h-8 rounded-lg ${bg} border-2 ${isSelected ? 'border-white ring-4 ring-blue-500' : 'border-slate-900'} shadow-md flex items-center justify-center text-white`}>
                          <ShoppingCart className="h-4 w-4" />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            <div className="bg-slate-900 p-4 text-slate-400 text-xs flex justify-between items-center">
              <span>Simulasi Dinamis Aktif. Menampilkan {calculatedMinimarkets.length} Ritel.</span>
              <span>Radius: <strong>{bufferRadius}m</strong></span>
            </div>
          </div>

          {/* Halaman 3: Detail Lokasi */}
          {selectedMinimarket && (
            <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 shadow-md">
              <div className="flex justify-between items-start gap-4 flex-wrap">
                <div>
                  <span className="text-xs font-extrabold text-blue-900 bg-blue-50 px-2.5 py-1 rounded-md">Pages 3: Detail Lokasi Ritel</span>
                  <h2 className="text-2xl font-black text-slate-900 mt-2">{selectedMinimarket.name}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-black ${
                    selectedMinimarket.status === 'PELANGGARAN' ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {selectedMinimarket.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6 pt-6 border-t border-slate-100">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Alamat Lengkap</span>
                  <p className="text-sm font-bold text-slate-800 mt-1">{selectedMinimarket.address}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Jarak ke Pasar</span>
                  <p className="text-sm font-black text-slate-950 mt-1">{selectedMinimarket.distance} meter</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Tanggal Verifikasi</span>
                  <p className="text-sm font-bold text-slate-800 mt-1">{selectedMinimarket.verifiedDate}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Tingkat Risiko</span>
                  <p className="text-sm font-bold mt-1 text-rose-600">{selectedMinimarket.risk}</p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-150 flex justify-between items-center flex-wrap gap-4">
                <p className="text-xs text-slate-400">Ajukan sanggahan apabila data zonasi tidak sesuai atau jika izin usaha diperoleh secara sah.</p>
                <button 
                  onClick={() => setShowAppealModal(true)}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-5 py-3 rounded-xl transition-all"
                >
                  Ajukan Banding
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
