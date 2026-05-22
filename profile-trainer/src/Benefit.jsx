import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import { Flame, Brain, ShieldCheck, Clock } from 'lucide-react';
import { supabaseData } from './function/supabaseData';

const Benefit = () => {
  // const benefits = [
  //   {
  //     title: "Fat Loss Maksimal",
  //     desc: "Bakar hingga 800+ kalori dalam satu sesi dengan metode High-Intensity Interval Training (HIIT) boxing.",
  //     icon: <Flame className="w-10 h-10 text-orange-500" />,
  //     bg: "bg-orange-50"
  //   },
  //   {
  //     title: "Mental Toughness",
  //     desc: "Tinju bukan cuma soal fisik, tapi melatih ketenangan pikiran di bawah tekanan dan disiplin diri.",
  //     icon: <Brain className="w-10 h-10 text-purple-500" />,
  //     bg: "bg-purple-50"
  //   },
  //   {
  //     title: "Teknik Profesional",
  //     desc: "Belajar fundamental striking, parrying, dan footwork yang benar agar latihan aman dan efektif.",
  //     icon: <ShieldCheck className="w-10 h-10 text-blue-500" />,
  //     bg: "bg-blue-50"
  //   },
  //   {
  //     title: "Jadwal Fleksibel",
  //     desc: "Sesi privat yang bisa disesuaikan dengan kesibukan kantormu atau jadwal kuliah harian.",
  //     icon: <Clock className="w-10 h-10 text-emerald-500" />,
  //     bg: "bg-emerald-50"
  //   }
  // ];

  const [benefitData, setBenefitData] = useState(null);
  
      useEffect(()=>{
          const fetchHero = async()=>{
              const {data, error} = await supabaseData.from("benefits").select("*").order("id");
  
              if(data && !error){
                  setBenefitData(data);
                  console.log(`Ini data benefit: ${JSON.stringify(data)}`)
              }
          };
  
          fetchHero();
      },[])
  
      const defaultBenefits = [
    {
      title: "Fat Loss Maksimal",
      description: "...",
      icon: <Flame className="w-10 h-10 text-orange-500" />,
      bg: "bg-orange-50"
    },
    {
      title: "Mental Toughness",
      description: "...",
      icon: <Brain className="w-10 h-10 text-purple-500" />,
      bg: "bg-purple-50"
    },
    {
      title: "Teknik Profesional",
      descripton: "...",
      icon: <ShieldCheck className="w-10 h-10 text-blue-500" />,
      bg: "bg-blue-50"
    },
    {
      title: "Jadwal Fleksibel",
      description: "...",
      icon: <Clock className="w-10 h-10 text-emerald-500" />,
      bg: "bg-emerald-50"
    }
  ];

  const finalData = benefitData ? benefitData : defaultBenefits;


  return (
    <section id="benefit" className="w-full py-20 px-[5%] bg-slate-50">
      <div className="text-center mb-12">
        <h2 className="text-slate-900 font-semibold text-4xl text-left py-5 font-robotoflex">
          Kenapa Harus Latihan Boxing di Sini?
        </h2>
        <p className="text-slate-600 font-monserat max-w-2xl text-left">
          Kami memberikan lebih dari sekadar keringat. Kami membangun versi terbaik dari dirimu melalui disiplin tinju.
        </p>
      </div>

      <div className="pt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {finalData.map((item, index) => (
          <div 
            key={index} 
            className="rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group flex flex-col gap-3"
          >
            <div className='border w-full h-50 rounded-xl group overflow-hidden' >
              <div className='w-full h-full bg-cover bg-no-repeat bg-center group-hover:scale-[1.02] transition duration-300' style={{backgroundImage: `url('${item.image_url}')`}}></div>
            </div>
            <div className='flex justify-between items-center px-6'>
            <h3 className="text-xl font-bold text-slate-800 font-monserat">
              {item.title}
            </h3>
            <div className={`w-8 h-8 ${item.bg} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform place-center`}>
              {defaultBenefits[index].icon}
            </div>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed font-monserat px-6 pt-2 pb-6">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Benefit;