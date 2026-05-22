import React from 'react';
import { Dumbbell, Target, Zap, ShieldCheck, XCircle, CheckCircle2 } from 'lucide-react';

const ComparisonSection = () => {
  const comparisons = [
    {
      feature: "Variasi Gerakan",
      gym: "Monoton & Berulang",
      boxing: "Dinamis & Selalu Baru",
      icon: <Zap className="w-5 h-5" />
    },
    {
      feature: "Fokus Latihan",
      gym: "Hitung Repetisi",
      boxing: "Kecepatan & Refleks",
      icon: <Target className="w-5 h-5" />
    },
    {
      feature: "Hasil Akhir",
      gym: "Otot Terisolasi",
      boxing: "Full Body & Kardio",
      icon: <Dumbbell className="w-5 h-5" />
    },
    {
      feature: "Nilai Tambah",
      gym: "Hanya Olahraga",
      boxing: "Self-Defense Skill",
      icon: <ShieldCheck className="w-5 h-5" />
    }
  ];

  return (
    <section className="w-full bg-linear-to-r">
      {/* Mobile View: Stacked Cards */}
      <div className="block md:hidden space-y-4">
        {comparisons.map((item, index) => (
          <div key={index} className="border-2 border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="bg-slate-50 p-3 flex items-center gap-3 border-b-2 border-slate-200">
              <span className="text-blue-700">{item.icon}</span>
              <span className="font-robotoflex font-bold text-slate-800">{item.feature}</span>
            </div>
            <div className="grid grid-cols-2 bg-white">
              <div className="p-4 border-r border-slate-100 flex flex-col gap-2">
                <span className="text-xs tracking-wider uppercase text-slate-400 font-bold font-notosans">Gym Biasa</span>
                <p className="text-xs font-notosans text-slate-500 flex items-start gap-1">
                  <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" /> {item.gym}
                </p>
              </div>
              <div className="p-4 bg-blue-50/30 flex flex-col gap-2">
                <span className="text-xs uppercase tracking-wider text-blue-600 font-bold font-notosans">Boxing</span>
                <p className="text-xs text-slate-800 font-semibold flex items-start gap-1 font-notosans">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> {item.boxing}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop View: Comparison Table */}
      <div className="hidden md:block overflow-hidden rounded-xl border-2 border-slate-200 shadow-lg">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-800 text-white font-monserat">
              <th className="p-6">Fitur Latihan</th>
              <th className="p-6 border-l border-slate-700">Gym Biasa (Bosan)</th>
              <th className="p-6 border-l border-slate-700 bg-blue-700">Boxing (Dinamis)</th>
            </tr>
          </thead>
          <tbody className="font-monserat">
            {comparisons.map((item, index) => (
              <tr key={index} className="border-b border-slate-200 hover:bg-slate-50 transition-colors">
                <td className="p-6 flex items-center gap-3 font-semibold text-slate-700">
                  <span className="text-blue-600">{item.icon}</span>
                  {item.feature}
                </td>
                <td className="p-6 border-l border-slate-100 text-slate-500 italic">
                  <div className="flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-red-400" />
                    {item.gym}
                  </div>
                </td>
                <td className="p-6 border-l border-slate-100 bg-blue-50/50 font-bold text-slate-900">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    {item.boxing}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Call to Action Teknis */}
      <p className="mt-8 text-center text-slate-500 text-sm font-monserat italic">
        *Berdasarkan testimoni klien: "Setelah 30 menit boxing, stres hilang dan tubuh terasa jauh lebih ringan dibanding 1 jam di treadmill."
        <a href="#testimoni" className='font-notosans text-sm text-purple-800 font-semibold'>Lihat testimoni</a>
      </p>
    </section>
  );
};

export default ComparisonSection;