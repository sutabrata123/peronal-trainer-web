import { useState, useEffect } from 'react';
import AdminNavbar from './AdminNavbar';
import { supabaseData } from '../function/supabaseData';

export default function EditTestimoni() {

  const [testimoni, setTestimoni] = useState([]);
  const [loading, setLoading] = useState(false);

  // ambil data saat halaman dibuka
  useEffect(() => {
    fetchTestimoni();
  }, []);

  const fetchTestimoni = async () => {
    const { data, error } = await supabaseData
      .from('testimoni')
      .select('*')
      .order('id', { ascending: true });

    if (data) setTestimoni(data);
  };

  // update text di state
  const handleTextChange = (id, field, value) => {
    setTestimoni(
      testimoni.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  // simpan perubahan
  const handleSave = async (id) => {

    setLoading(true);

    const itemToUpdate = testimoni.find(t => t.id === id);

    try {

      const { error } = await supabaseData
        .from('testimoni')
        .update({
          main_text: itemToUpdate.main_text,
          name: itemToUpdate.name,
          text: itemToUpdate.text
        })
        .eq('id', id);

      if (error) throw error;

      alert(`Testimoni #${id} berhasil diperbarui!`);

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
          <span className="flex w-4 h-4 bg-blue-900 rounded-full"></span>
          Edit Section Testimoni
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {testimoni.map((item) => (

            <div
              key={item.id}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col"
            >

              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-blue-800">
                  Testimoni #{item.id}
                </h3>
              </div>

              {/* MAIN TEXT */}
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1">
                Ulasan
              </label>

              <textarea
                className="w-full border p-2 rounded-lg h-28 text-sm text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none mb-4"
                value={item.main_text || ""}
                onChange={(e) =>
                  handleTextChange(item.id, "main_text", e.target.value)
                }
              />

              {/* NAME */}
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1">
                Nama
              </label>

              <input
                type="text"
                className="w-full border p-2 rounded-lg mb-4 font-semibold text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                value={item.name || ""}
                onChange={(e) =>
                  handleTextChange(item.id, "name", e.target.value)
                }
              />

              {/* TEXT SHORT */}
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1">
                Highlight (2-3 kata)
              </label>

              <input
                type="text"
                className="w-full border p-2 rounded-lg text-sm text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none"
                value={item.text || ""}
                onChange={(e) =>
                  handleTextChange(item.id, "text", e.target.value)
                }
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