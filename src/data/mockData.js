export const chartData = [
  { month: 'Jan', value: 65 },
  { month: 'Feb', value: 72 },
  { month: 'Mar', value: 78 },
  { month: 'Apr', value: 85 },
  { month: 'Mei', value: 89 },
  { month: 'Jun', value: 94 }
];

export const initialPasarData = [
  { id: 'psr-1', name: 'Pasar Wonokromo', lat: 150, lng: 200, status: 'Aktif', komoditas: 'Sembako, Sayur, Daging' },
  { id: 'psr-2', name: 'Pasar Genteng Baru', lat: 320, lng: 450, status: 'Aktif', komoditas: 'Elektronik, Oleh-oleh, Kuliner' },
  { id: 'psr-3', name: 'Pasar Pucang Anom', lat: 240, lng: 550, status: 'Aktif', komoditas: 'Sembako, Pakaian, Jajanan' },
  { id: 'psr-4', name: 'Pasar Keputran', lat: 210, lng: 320, status: 'Aktif', komoditas: 'Sayur Grosir, Rempah' }
];

export const initialMinimarketData = [
  { id: 'mm-1', name: 'Alfamart Darmo', lat: 160, lng: 220, address: 'Jl. Raya Darmo No. 84', verifiedDate: '12 Januari 2026', associatedPasarId: 'psr-1', initialDistance: 220 },
  { id: 'mm-2', name: 'Indomaret Wonokromo', lat: 145, lng: 180, address: 'Jl. Wonokromo No. 12', verifiedDate: '24 Januari 2026', associatedPasarId: 'psr-1', initialDistance: 110 },
  { id: 'mm-3', name: 'Circle K Genteng', lat: 310, lng: 420, address: 'Jl. Genteng Kali No. 15', verifiedDate: '05 Februari 2026', associatedPasarId: 'psr-2', initialDistance: 310 },
  { id: 'mm-4', name: 'Superindo Pucang', lat: 290, lng: 590, address: 'Jl. Pucang Anom Timur No. 3', verifiedDate: '10 Februari 2026', associatedPasarId: 'psr-3', initialDistance: 640 },
  { id: 'mm-5', name: 'Indomaret Fresh Keputran', lat: 220, lng: 310, address: 'Jl. Keputran No. 44', verifiedDate: '18 Januari 2026', associatedPasarId: 'psr-4', initialDistance: 120 },
  { id: 'mm-6', name: 'Alfamidi Kertajaya', lat: 380, lng: 580, address: 'Jl. Kertajaya Raya No. 120', verifiedDate: '22 Februari 2026', associatedPasarId: 'psr-3', initialDistance: 1400 },
  { id: 'mm-7', name: 'Yomart Kusuma Bangsa', lat: 450, lng: 380, address: 'Jl. Kusuma Bangsa No. 11', verifiedDate: '28 Februari 2026', associatedPasarId: 'psr-2', initialDistance: 1300 },
  { id: 'mm-8', name: 'Alfamart Basuki Rahmat', lat: 350, lng: 400, address: 'Jl. Basuki Rahmat No. 25', verifiedDate: '12 Januari 2026', associatedPasarId: 'psr-2', initialDistance: 435 }
];
