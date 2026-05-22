import { useState, useEffect } from "react";
import AdminNavbar from "./AdminNavbar";
import { supabaseData } from "../function/supabaseData";

export default function EditAbout() {

  const [bgFile, setBgFile] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAbout();
  }, []);

  const fetchAbout = async () => {

    const { data, error } = await supabaseData
      .from("about")
      .select("*")
      .eq("id", 1)
      .single();

    if (error) {
      console.log("error fetch about:", error);
    }

  };

  const handleSave = async () => {

    if (!bgFile) {
      alert("Pilih gambar dulu");
      return;
    }

    setLoading(true);

    try {

      const fileExt = bgFile.name.split(".").pop();
      const fileName = `about-bg-${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabaseData.storage
        .from("boxing-contents")
        .upload(fileName, bgFile);

      if (uploadError) throw uploadError;

      const { data } = supabaseData.storage
        .from("boxing-contents")
        .getPublicUrl(fileName);

      const publicUrl = data.publicUrl;

      const { error } = await supabaseData
        .from("about")
        .update({ about_bg: publicUrl })
        .eq("id", 1);

      if (error) throw error;

      alert("Background About berhasil diperbarui!");

      setBgFile(null);

    } catch (err) {

      alert("Gagal menyimpan: " + err.message);

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="min-h-screen bg-slate-100 pb-20 font-notosans">

      <AdminNavbar />

      <div className="max-w-2xl mx-auto py-5 px-[5%] rounded-2xl flex flex-col gap-3">

        <h2 className="text-2xl font-bold mb-6 flex gap-2 items-center">
          <span className="flex w-4 h-4 bg-blue-900 rounded-full"></span>
          Edit Section About
        </h2>

        <div className="bg-white border rounded-xl p-4">

          <label className="block mb-2 text-sm font-medium">
            Ganti Background About
          </label>

          <input
            type="file"
            className="mb-6 text-sm"
            onChange={(e) => setBgFile(e.target.files[0])}
          />

          <button
            onClick={handleSave}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg active:scale-95 disabled:bg-slate-400"
          >
            {loading ? "Menyimpan..." : "Simpan Background About"}
          </button>

        </div>

      </div>
    </div>
  );
}