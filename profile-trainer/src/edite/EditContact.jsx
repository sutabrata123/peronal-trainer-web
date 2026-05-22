import { useState, useEffect } from 'react';
import AdminNavbar from './AdminNavbar';
import { supabaseData } from '../function/supabaseData';

export default function EditContact() {

  const [location, setLocation] = useState("");
  const [timeOperasional, setTimeOperasional] = useState("");
  const [nomorHp, setNomorHp] = useState("");
  const [linkMap, setLinkMap] = useState("");
  const [loading, setLoading] = useState(false);

  // ambil data saat halaman dibuka
  useEffect(() => {
    fetchContact();
  }, []);

  const fetchContact = async () => {
    const { data, error } = await supabaseData
      .from('contact')
      .select('*')
      .eq('id', 1)
      .single();

    if (data) {
      setLocation(data.location || "");
      setTimeOperasional(data.time_operasional || "");
      setNomorHp(data.nomor_hp || "");
    }
  };

  const handleSave = async () => {

    setLoading(true);

    try {

      const { error } = await supabaseData
        .from('contact')
        .upsert({
          id: 1,
          location: location,
          time_operasional: timeOperasional,
          nomor_hp: nomorHp,
          link_map: linkMap
        });

      if (error) throw error;

      alert("Kontak berhasil diperbarui!");

    } catch (err) {
      alert("Gagal menyimpan: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 pb-20 font-notosans">

      <AdminNavbar />

      <div className="max-w-2xl mx-auto py-5 px-[5%] rounded-2xl flex flex-col gap-6">

        {/* EDIT LOKASI */}
        <div>
          <h2 className="text-2xl font-bold mb-6 flex gap-2 items-center">
            <span className="flex w-4 h-4 bg-green-600 rounded-full"></span>
            Edit Kontak
          </h2>

          <div className="border p-4 rounded-xl bg-white">
            <label className="block mb-2 text-sm font-medium">
              Lokasi Gym
            </label>

            <textarea
              className="w-full border p-3 rounded-lg h-28"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
        </div>


        {/* JAM OPERASIONAL */}
        <div>

          <div className="border p-4 rounded-xl bg-white">
            <label className="block mb-2 text-sm font-medium">
              Jam Buka
            </label>

            <textarea
              className="w-full border p-3 rounded-lg h-28"
              value={timeOperasional}
              onChange={(e) => setTimeOperasional(e.target.value)}
            />
          </div>
        </div>


        {/* NOMOR WHATSAPP */}
        <div>

          <div className="border p-4 rounded-xl bg-white">
            <label className="block mb-2 text-sm font-medium">
              Nomor Whatsapp
            </label>

            <input
              type="text"
              className="w-full border p-3 rounded-lg"
              value={nomorHp}
              onChange={(e) => setNomorHp(e.target.value)}
            />
          </div>
        </div>

        <div>

          <div className="border p-4 rounded-xl bg-white">
            <label className="block mb-2 text-sm font-medium">
              Link Map
            </label>

            <input
              type="text"
              className="w-full border p-3 rounded-lg"
              value={linkMap}
              onChange={(e) => setLinkMap(e.target.value)}
            />
          </div>
        </div>

        {/* BUTTON SAVE */}
        <button
          onClick={handleSave}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition shadow-lg mt-4 active:scale-95 disabled:bg-slate-400"
        >
          {loading ? "Sedang Menyimpan..." : "Simpan Perubahan"}
        </button>

      </div>

    </div>
  );
}