import { useState, useEffect } from 'react';
import AdminNavbar from './AdminNavbar';
import { supabaseData } from '../function/supabaseData'; // Pastikan path benar

export default function EditBenefit() {
  const [benefits, setBenefits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [files, setFiles] = useState({}); // State untuk menampung file per ID

  // --- 1. AMBIL DATA SAAT HALAMAN DIBUKA ---
  useEffect(() => {
    fetchBenefits();
  }, []);

  const fetchBenefits = async () => {
    const { data, error } = await supabaseData
      .from('benefits')
      .select('*')
      .order('id', { ascending: true });
    
    if (data) setBenefits(data);
  };

  // Helper untuk update teks di state array
  const handleTextChange = (id, field, value) => {
    setBenefits(benefits.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  // Helper untuk menangkap file input
  const handleFileChange = (id, file) => {
    setFiles({ ...files, [id]: file });
  };

  // --- 2. LOGIKA SIMPAN PER ITEM ---
  const handleSave = async (id) => {
    setLoading(true);
    const itemToUpdate = benefits.find(b => b.id === id);
    const selectedFile = files[id];

    try {
      let finalImageUrl = itemToUpdate.image_url;

      // Jika ada file baru dipilih, upload dulu
      if (selectedFile) {
        const fileExt = selectedFile.name.split('.').pop();
        const fileName = `benefit-${id}-${Date.now()}.${fileExt}`;
        
        const { error: uploadError } = await supabaseData.storage
          .from('boxing-contents')
          .upload(fileName, selectedFile);

        if (uploadError) throw uploadError;

        // Ambil URL Publik
        const { data: urlData } = supabaseData.storage
          .from('boxing-contents')
          .getPublicUrl(fileName);
        
        finalImageUrl = urlData.publicUrl;
      }

      // Update Database
      const { error: dbError } = await supabaseData
        .from('benefits')
        .update({ 
          title: itemToUpdate.title, 
          description: itemToUpdate.description,
          image_url: finalImageUrl 
        })
        .eq('id', id);

      if (dbError) throw dbError;

      alert(`Keunggulan #${id} Berhasil Diperbarui!`);
      // Update state local agar URL gambar terbaru muncul jika ada
      setBenefits(benefits.map(b => b.id === id ? { ...b, image_url: finalImageUrl } : b));
      
    } catch (err) {
      alert("Gagal menyimpan: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 pb-20 font-notosans">
      <AdminNavbar />
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-8 flex gap-2 items-center">
          <span className='flex w-4 h-4 bg-slate-800 rounded-full'></span>
          Edit Section Keunggulan
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-red-600">Keunggulan #{item.id}</h3>
                {item.image_url && (
                  <span className="text-[10px] bg-green-100 text-green-600 px-2 py-0.5 rounded-full font-bold uppercase">Sudah ada gambar</span>
                )}
              </div>
              
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1">Ganti Gambar</label>
              <input 
                type="file" 
                className="text-xs mb-4 file:mr-4 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200" 
                onChange={(e) => handleFileChange(item.id, e.target.files[0])}
              />
              
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1">Judul Keunggulan</label>
              <input 
                type="text" 
                className="w-full border p-2 rounded-lg mb-4 font-semibold text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none" 
                value={item.title} 
                onChange={(e) => handleTextChange(item.id, 'title', e.target.value)} 
              />
              
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1">Deskripsi</label>
              <textarea 
                className="w-full border p-2 rounded-lg h-28 text-sm text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none" 
                value={item.description}
                onChange={(e) => handleTextChange(item.id, 'description', e.target.value)}
              />
              
              <button 
                onClick={() => handleSave(item.id)}
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition mt-6 active:scale-95 disabled:bg-slate-300 shadow-lg shadow-blue-600/20"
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