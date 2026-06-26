import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AppealModal from './components/AppealModal';
import Dashboard from './pages/Dashboard';
import PetaZonasi from './pages/PetaZonasi';
import Analitik from './pages/Analitik';
import LaporanWarga from './pages/LaporanWarga';
import Tracking from './pages/Tracking';
import OpenData from './pages/OpenData';
import AdminPanel from './pages/AdminPanel';

import { initialPasarData, initialMinimarketData } from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [adminSubTab, setAdminSubTab] = useState('Dashboard');
  
  const [filterProvinsi, setFilterProvinsi] = useState('Jawa Timur');
  const [filterKabupaten, setFilterKabupaten] = useState('Kota Surabaya');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [bufferRadius, setBufferRadius] = useState(1000);
  
  const [selectedMinimarket, setSelectedMinimarket] = useState(initialMinimarketData[7]);
  const [searchQuery, setSearchQuery] = useState('');

  const [citizenReport, setCitizenReport] = useState({ name: '', email: '', gps: '', file: null, description: '' });
  const [reportSuccess, setReportSuccess] = useState(false);
  const [createdReportId, setCreatedReportId] = useState('');
  
  const [searchTrackId, setSearchTrackId] = useState('LP-2026-001245');
  const [trackedReport, setTrackedReport] = useState({
    id: 'LP-2026-001245',
    reporter: 'Rian Hidayat',
    date: '04 Juni 2026',
    status: 'Diverifikasi',
    location: 'Samping Pasar Genteng Baru, Jl. Genteng Kali',
    description: 'Pembangunan ritel berjarak dekat.'
  });

  const [showAppealModal, setShowAppealModal] = useState(false);
  const [appealReason, setAppealReason] = useState('');
  const [appealSuccess, setAppealSuccess] = useState(false);
  const [downloadToast, setDownloadToast] = useState(null);

  // Dynamic Buffer Calculation
  const calculatedMinimarkets = useMemo(() => {
    return initialMinimarketData.map(mm => {
      const pasar = initialPasarData.find(p => p.id === mm.associatedPasarId);
      if (!pasar) return { ...mm, distance: mm.initialDistance, status: 'PATUH' };
      const dx = mm.lat - pasar.lat;
      const dy = mm.lng - pasar.lng;
      const distanceMeters = Math.round(Math.sqrt(dx*dx + dy*dy) * 3);
      
      let status = 'PATUH';
      let risk = 'RENDAH';
      if (distanceMeters < bufferRadius) {
        if (distanceMeters < (bufferRadius * 0.5)) {
          status = 'PELANGGARAN';
          risk = 'TINGGI';
        } else {
          status = 'DALAM PROSES';
          risk = 'SEDANG';
        }
      }
      return { ...mm, distance: distanceMeters, status, risk };
    });
  }, [bufferRadius]);

  const statistics = useMemo(() => {
    const totalPasar = initialPasarData.length;
    const totalMinimarket = calculatedMinimarkets.length;
    const patuh = calculatedMinimarkets.filter(m => m.status === 'PATUH').length;
    const pelanggaran = calculatedMinimarkets.filter(m => m.status === 'PELANGGARAN').length;

    return {
      totalPasar: 15234 + totalPasar - 4,
      totalMinimarket: 48512 + totalMinimarket - 8,
      totalPatuh: 42310 + patuh - 5,
      totalPelanggaran: 5124 + pelanggaran - 3
    };
  }, [calculatedMinimarkets]);

  const handleDownload = (datasetName, format) => {
    setDownloadToast(`Mengunduh ${datasetName} dalam format ${format}...`);
    setTimeout(() => setDownloadToast(null), 3000);
  };

  const handleReportSubmit = (e) => {
    e.preventDefault();
    const newId = `LP-2026-00${Math.floor(1000 + Math.random() * 9000)}`;
    setCreatedReportId(newId);
    setReportSuccess(true);
    setSearchTrackId(newId);
    setTrackedReport({
      id: newId,
      reporter: citizenReport.name,
      date: 'Hari ini',
      status: 'Diterima',
      location: citizenReport.gps,
      description: citizenReport.description
    });
  };

  const simulateGPS = () => {
    setCitizenReport(prev => ({ ...prev, gps: `S 7.2575° , E 112.7521° (Surabaya)` }));
  };

  const handleAppealSubmit = (e) => {
    e.preventDefault();
    setAppealSuccess(true);
    setTimeout(() => {
      setShowAppealModal(false);
      setAppealSuccess(false);
      setAppealReason('');
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col">
      {downloadToast && (
        <div className="fixed bottom-6 right-6 bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl z-50">
          <span>{downloadToast}</span>
        </div>
      )}

      <Navbar 
        activeTab={activeTab} setActiveTab={setActiveTab} 
        isAdminMode={isAdminMode} setIsAdminMode={setIsAdminMode} 
        setAdminSubTab={setAdminSubTab} 
      />

      <div className="flex-grow">
        {isAdminMode ? (
          <AdminPanel 
            adminSubTab={adminSubTab} setAdminSubTab={setAdminSubTab} 
            bufferRadius={bufferRadius} setBufferRadius={setBufferRadius} 
            statistics={statistics} calculatedMinimarkets={calculatedMinimarkets} 
            trackedReport={trackedReport} setTrackedReport={setTrackedReport} 
            setActiveTab={setActiveTab} 
          />
        ) : (
          <>
            {activeTab === 'Dashboard' && (
              <Dashboard 
                statistics={statistics} searchQuery={searchQuery} 
                setSearchQuery={setSearchQuery} setActiveTab={setActiveTab} 
              />
            )}
            {activeTab === 'Peta Zonasi' && (
              <PetaZonasi 
                filterProvinsi={filterProvinsi} setFilterProvinsi={setFilterProvinsi}
                filterKabupaten={filterKabupaten} setFilterKabupaten={setFilterKabupaten}
                filterStatus={filterStatus} setFilterStatus={setFilterStatus}
                bufferRadius={bufferRadius} setBufferRadius={setBufferRadius}
                calculatedMinimarkets={calculatedMinimarkets}
                selectedMinimarket={selectedMinimarket} setSelectedMinimarket={setSelectedMinimarket}
                setShowAppealModal={setShowAppealModal}
              />
            )}
            {activeTab === 'Analitik' && <Analitik />}
            {activeTab === 'Laporan Warga' && (
              <LaporanWarga 
                citizenReport={citizenReport} setCitizenReport={setCitizenReport}
                reportSuccess={reportSuccess} setReportSuccess={setReportSuccess}
                createdReportId={createdReportId} handleReportSubmit={handleReportSubmit}
                simulateGPS={simulateGPS}
              />
            )}
            {activeTab === 'Tracking' && (
              <Tracking 
                searchTrackId={searchTrackId} setSearchTrackId={setSearchTrackId}
                trackedReport={trackedReport}
              />
            )}
            {activeTab === 'Open Data' && <OpenData handleDownload={handleDownload} />}
          </>
        )}
      </div>

      <Footer />

      <AppealModal 
        showAppealModal={showAppealModal} setShowAppealModal={setShowAppealModal}
        selectedMinimarket={selectedMinimarket} appealReason={appealReason}
        setAppealReason={setAppealReason} appealSuccess={appealSuccess}
        handleAppealSubmit={handleAppealSubmit}
      />
    </div>
  );
}