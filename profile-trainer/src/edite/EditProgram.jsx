import { useState, useEffect } from 'react';
import AdminNavbar from './AdminNavbar';
import { supabaseData } from '../function/supabaseData'; // Sesuaikan path config kamu

export default function EditProgram() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(false);

  // --- 1. AMBIL DATA SAAT HALAMAN DIBUKA ---
  useEffect(() => {
    fetchPrograms();
  }, []);

  const fetchPrograms = async () => {
    const { data, error } = await supabaseData
      .from('programs')
      .select('*')
      .order('id', { ascending: true });
    
    if (data) setPrograms(data);
  };

  // Helper untuk update state input secara lokal
  const handleChange = (id, field, value) => {
    setPrograms(programs.map(prog => 
      prog.id === id ? { ...prog, [field]: value } : prog
    ));
  };

  // --- 2. LOGIKA SIMPAN PER PAKET ---
  const handleSave = async (id) => {
    setLoading(true);
    const progToUpdate = programs.find(p => p.id === id);

    try {
      const { error } = await supabaseData
        .from('programs')
        .update({
          main_title: progToUpdate.main_title,
          part_title: progToUpdate.part_title,
          total_price: progToUpdate.total_price,
          session_price: progToUpdate.session_price
        })
        .eq('id', id);

      if (error) throw error;
      alert(`Paket ${progToUpdate.main_title} Berhasil Diperbarui!`);
    } catch (err) {
      alert("Gagal menyimpan: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 pb-20 font-notosans">
      <AdminNavbar />
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6 flex gap-2 items-center">
          <span className='flex w-4 h-4 bg-purple-600 rounded-full'></span>
          Edit Section Program 
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {programs.map((prog) => (
            <div key={prog.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="mb-4">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Nama Paket Utama</label>
                <input 
                  type="text" 
                  className="w-full border-b border-slate-100 py-1 mb-2 font-bold text-lg text-slate-800 focus:border-purple-500 outline-none" 
                  value={prog.main_title} 
                  onChange={(e) => handleChange(prog.id, 'main_title', e.target.value)}
                />
                
                <label className="text-[10px] font-bold text-slate-400 uppercase">Keterangan Sesi (Kurung)</label>
                <input 
                  type="text" 
                  className="w-full border-b border-slate-100 py-1 text-sm text-slate-500 focus:border-purple-500 outline-none" 
                  value={prog.part_title} 
                  onChange={(e) => handleChange(prog.id, 'part_title', e.target.value)}
                />
              </div>
              
              <div className="mb-4">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Total Harga (Rp)</label>
                <div className="flex items-center gap-1 border-b border-slate-100">
                  <span className="text-slate-400 text-sm">Rp</span>
                  <input 
                    type="text" 
                    className="w-full py-1 font-semibold text-blue-700 focus:border-purple-500 outline-none" 
                    value={prog.total_price} 
                    onChange={(e) => handleChange(prog.id, 'total_price', e.target.value)}
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Harga per Sesi (Rp)</label>
                <div className="flex items-center gap-1 border-b border-slate-100">
                  <span className="text-slate-400 text-sm">Rp</span>
                  <input 
                    type="text" 
                    className="w-full py-1 font-semibold text-slate-700 focus:border-purple-500 outline-none" 
                    value={prog.session_price} 
                    onChange={(e) => handleChange(prog.id, 'session_price', e.target.value)}
                  />
                </div>
              </div>

              <button 
                onClick={() => handleSave(prog.id)}
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition active:scale-95 disabled:bg-slate-300 shadow-lg shadow-blue-600/10"
              >
                {loading ? "Menyimpan..." : "Simpan Perubahan"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}