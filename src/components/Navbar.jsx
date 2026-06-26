import React from 'react';
import { Map as MapIcon, Sliders, User, Menu } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, isAdminMode, setIsAdminMode, setAdminSubTab }) {
  const userNavItems = ['Dashboard', 'Peta Zonasi', 'Analitik', 'Laporan Warga', 'Tracking', 'Open Data'];

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setIsAdminMode(false); setActiveTab('Dashboard'); }}>
            <div className="bg-blue-950 p-2.5 rounded-xl shadow-inner">
              <MapIcon className="h-7 w-7 text-emerald-400" />
            </div>
            <div>
              <div className="flex items-center leading-none">
                <span className="font-black text-2xl tracking-wider text-blue-950">
                  ZONA<span className="text-emerald-500">AMAN</span>
                </span>
              </div>
              <span className="text-[9px] font-bold tracking-widest text-slate-400 uppercase">GIS Pasar Tradisional</span>
            </div>
          </div>

          {/* Desktop Nav */}
          {!isAdminMode ? (
            <div className="hidden lg:flex items-center space-x-2">
              {userNavItems.map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveTab(item)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold tracking-wide transition-all ${
                    activeTab === item
                      ? 'bg-blue-50 text-blue-900 border-b-2 border-blue-900'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          ) : (
            <div className="hidden lg:flex items-center space-x-2">
              <div className="bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1.5 rounded-lg text-xs font-bold uppercase flex items-center gap-1.5">
                <Sliders className="h-4 w-4" /> Mode Admin Aktif
              </div>
            </div>
          )}

          {/* Portal Action */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => {
                setIsAdminMode(!isAdminMode);
                if (!isAdminMode) setAdminSubTab('Dashboard');
              }}
              className={`hidden sm:flex items-center gap-2 text-sm font-bold px-4 py-2.5 rounded-xl border transition-all ${
                isAdminMode 
                  ? 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100' 
                  : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <User className="h-4 w-4" />
              {isAdminMode ? 'Logout Admin' : 'Admin Portal'}
            </button>
            
            <button className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
    
          <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}