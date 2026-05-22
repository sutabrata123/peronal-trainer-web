import { Link } from 'react-router-dom';

export default function AdminNavbar() {
  return (
    <nav className="w-full bg-slate-900 p-4 flex gap-6 justify-center mb-10 shadow-lg sticky top-0 z-50 overflow-auto">
      {/* Menggunakan target="_self" atau link biasa jika ingin kembali ke index.html utama */}
      <a href="/" className="text-slate-400 hover:text-white text-sm mr-4">Keluar Admin</a>
      
      <Link to="/edithero" className="text-white hover:text-red-400 font-semibold border-b-2 border-transparent hover:border-red-400 transition-all">Edit Hero</Link>
      <Link to="/editabout" className="text-white hover:text-red-400 font-semibold border-b-2 border-transparent hover:border-red-400 transition-all">Edit Gambar Tentang</Link>
      <Link to="/editbenefit" className="text-white hover:text-red-400 font-semibold border-b-2 border-transparent hover:border-red-400 transition-all">Edit Benefit</Link>
      <Link to="/editprogram" className="text-white hover:text-red-400 font-semibold border-b-2 border-transparent hover:border-red-400 transition-all">Edit Program</Link>
      <Link to="/edittestimoni" className="text-white hover:text-red-400 font-semibold border-b-2 border-transparent hover:border-red-400 transition-all">Edit Testimoni</Link>
      <Link to="/editcontact" className="text-white hover:text-red-400 font-semibold border-b-2 border-transparent hover:border-red-400 transition-all">Edit Kontak</Link>
    </nav>
  );
}