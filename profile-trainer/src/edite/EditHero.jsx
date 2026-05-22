import { useState, useEffect } from 'react';
import AdminNavbar from './AdminNavbar';
import { supabaseData } from '../function/supabaseData'; 

export default function EditHero() {
  // State untuk data Hero Utama
  const [titleBlack, setTitleBlack] = useState("");
  const [titleRed, setTitleRed] = useState("");
  const [descRed, setDescRed] = useState("");
  const [descBlack, setDescBlack] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [bgFile, setBgFile] = useState(null);
  const [loading, setLoading] = useState(false);
  
  // State untuk 4 Kotak (diambil dari kolom JSONB cards_data)
  const [card, setCard] = useState([
    { id: 1, title: "", desc: "" },
    { id: 2, title: "", desc: "" },
    { id: 3, title: "", desc: "" },
    { id: 4, title: "", desc: "" }
  ]);

  // --- 1. AMBIL DATA SAAT HALAMAN DIBUKA ---
  useEffect(() => {
    fetchHeroData();
  }, []);

  const fetchHeroData = async () => {
    const { data: heroData, error } = await supabaseData
      .from('hero_settings')
      .select('*')
      .eq('id', 1)
      .single();

    if (heroData) {
      setTitleBlack(heroData.title_black || "");
      setTitleRed(heroData.title_red || "");
      setDescRed(heroData.desc_red || "");
      setDescBlack(heroData.desc_black || "");
      setVideoUrl(heroData.video_url || "");
      // Jika cards_data ada di database, masukkan ke state
      if (heroData.cards_data) {
        setCard(heroData.cards_data);
      }
    }
  };

  // Helper untuk update state array card secara lokal
  const updateCardState = (index, field, value) => {
    const newCards = [...card];
    newCards[index][field] = value;
    setCard(newCards);
  };

  // --- 2. LOGIKA SIMPAN SEMUA (HERO + VIDEO + CARDS) ---
  const handleSaveAll = async () => {
    setLoading(true);
    try {
      let publicUrl = null;

      // Upload gambar jika ada file baru dipilih
      if (bgFile) {
        const fileExt = bgFile.name.split('.').pop();
        const fileName = `hero-bg-${Date.now()}.${fileExt}`;
        const { error: uploadError } = await supabaseData.storage
          .from('boxing-contents')
          .upload(fileName, bgFile);

        if (uploadError) throw uploadError;

        const { data: urlData } = supabaseData.storage.from('boxing-contents').getPublicUrl(fileName);
        publicUrl = urlData.publicUrl;
      }

      // Gabungkan semua data menjadi satu objek untuk di-upsert
      const updateData = {
        id: 1,
        title_black: titleBlack,
        title_red: titleRed,
        desc_red: descRed,
        desc_black: descBlack,
        video_url: videoUrl,
        cards_data: card // Mengirimkan array card ke kolom JSONB
      };

      if (publicUrl) updateData.bg_image_url = publicUrl;

      const { error } = await supabaseData.from('hero_settings').upsert(updateData);
      
      if (error) throw error;
      alert("Semua Perubahan Berhasil Disimpan!");
    } catch (err) {
      alert("Gagal menyimpan: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 pb-20 font-notosans">
      <AdminNavbar />
      
      {/* SECTION EDIT TEXT HERO */}
      <div className="max-w-2xl mx-auto py-5 px-[5%] rounded-2xl flex flex-col gap-2">
        <h2 className="text-2xl font-bold mb-6 flex gap-2 items-center">
          <span className='flex w-4 h-4 bg-red-600 rounded-full'></span>
          Edit Section Hero
        </h2>
        
        <div className='border p-1 rounded-xl bg-white'>
          <label className="block mb-2 text-sm font-medium">Judul Utama (Text Hitam)</label>
          <textarea 
            className="w-full border p-3 rounded-lg mb-4 h-32"
            value={titleBlack}
            onChange={(e) => setTitleBlack(e.target.value)}
          />
        </div>

        <div className='border p-1 rounded-xl bg-white'>
          <label className="block mb-2 text-sm font-medium text-red-600">Judul Utama (Text Merah)</label>
          <textarea 
            className="w-full border p-3 rounded-lg mb-4 h-32"
            value={titleRed}
            onChange={(e) => setTitleRed(e.target.value)}
          />
        </div>

        <div className='border p-1 rounded-xl bg-white'>
          <label className="block mb-2 text-sm font-medium text-red-600">Deskripsi (Text Merah)</label>
          <textarea 
            className="w-full border p-3 rounded-lg mb-4 h-32"
            value={descRed}
            onChange={(e) => setDescRed(e.target.value)}
          />
        </div>

        <div className='border p-1 rounded-xl bg-white'>
          <label className="block mb-2 text-sm font-medium">Deskripsi (Text Hitam)</label>
          <textarea 
            className="w-full border p-3 rounded-lg mb-4 h-32"
            value={descBlack}
            onChange={(e) => setDescBlack(e.target.value)}
          />
        </div>

        <div className='bg-white p-1 rounded-xl border'>
          <label className="block mb-2 text-sm font-medium">Ganti Background Hero</label>
          <input type="file" className="mb-6 text-sm" onChange={(e) => setBgFile(e.target.files[0])} />
        </div>
      </div>

      {/* SECTION EDIT VIDEO */}
      <div className='max-w-2xl mx-auto py-5 px-[5%] rounded-2xl'>
        <h2 className="text-2xl font-bold mb-6 flex gap-2 items-center">
          <span className='flex w-4 h-4 bg-blue-600 rounded-full'></span>
          Edit Bagian Video
        </h2>
        <div className='bg-white border rounded-xl p-1'>
          <label className="block mb-2 text-sm font-medium">Link Video Youtube (URL)</label>
          <textarea 
            className="w-full border p-3 rounded-lg mb-4 h-20"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
          />
        </div>
      </div>

      {/* SECTION EDIT 4 KOTAK */}
      <div className='max-w-2xl mx-auto py-5 px-[5%] rounded-2xl flex flex-col gap-3'>
        <h2 className="text-2xl font-bold mb-6 flex gap-2 items-center">
          <span className='flex w-4 h-4 bg-slate-800 rounded-full'></span>
          Edit Bagian Konten (4 Kotak)
        </h2>
        {card.map((item, index)=> (
          <div className='rounded-2xl border border-slate-800/50 p-4 bg-white shadow-sm' key={index}>
            <label className="block mb-2 text-sm font-bold text-slate-700 uppercase italic">Kotak {item.id}</label>
            
            <label className="block mb-1 text-xs font-medium text-slate-400">Judul Konten</label>
            <textarea 
              className="w-full border p-2 rounded-lg mb-4 h-20"
              value={item.title}
              onChange={(e) => updateCardState(index, 'title', e.target.value)}
            />

            <label className="block mb-1 text-xs font-medium text-slate-400">Deskripsi</label>
            <textarea 
              className="w-full border p-2 rounded-lg h-32"
              value={item.desc}
              onChange={(e) => updateCardState(index, 'desc', e.target.value)}
            />
          </div>
        ))}

        {/* SATU TOMBOL UNTUK SEMUANYA */}
        <button 
          onClick={handleSaveAll}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition shadow-lg mt-10 active:scale-95 disabled:bg-slate-400"
        >
          {loading ? "Sedang Menyimpan..." : "Simpan Semua Perubahan Hero"}
        </button>
      </div>
    </div>
  );
}