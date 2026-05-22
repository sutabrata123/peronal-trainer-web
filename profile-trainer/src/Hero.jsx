import { useEffect, useState } from "react"
import { supabaseData } from "./function/supabaseData"


export default function Hero(){
    // const kotak = [{title: "0", text: '1'}, {title: "Personalized Program",text: 'Kurikulum latihan yang dirancang khusus sesuai dengan kondisi fisik dan target pribadi Anda, bukan one-size-fits-all.'},{title: "Teknik & Disiplin",text: 'Belajar fundamental tinju yang benar dari nol. Mengasah fokus mental sekaligus kekuatan fisik dalam setiap sesi.'},{title: "Jadwal Fleksibel",text: 'Atur waktu latihan private Anda di sela kesibukan. Kami menyediakan slot pagi hingga malam untuk kenyamanan Anda.'}]

    const [heroData, setHeroData] = useState(null);

    useEffect(()=>{
        const fetchHero = async()=>{
            const {data, error} = await supabaseData.from("hero_settings").select("*").eq("id", 1).single();

            if(data && !error){
                setHeroData(data);
            }
        };

        fetchHero();
    },[])

    const defaultKotak = [
        { title: "0", desc: "1" },
    { title: "Personalized Program", desc: "..." },
    { title: "Teknik & Disiplin", desc: "..." },
    { title: "Jadwal Fleksibel", desc: "..." },
    ];

    const kotak = heroData?.cards_data || defaultKotak;
    console.log(`Ini cards data: ${JSON.stringify(kotak)}`);
    // Gunakan gambar dari database:
    const bgImage = heroData?.bg_image_url || "/picture/background-hero.png";
    console.log(`Ini gambar: ${JSON.stringify(bgImage)}`);

    return(
        <section id="home" className="w-full  bg-cover bg-no-repeat bg-center" style={{backgroundImage: `url('${bgImage}')`}}>
            <div className="px-[5%] flex flex-col gap-1 pb-20 bg-linear-to-r from-white/80 to-white/10">
            <div className="w-[85%] flex flex-col gap-6 my-auto pt-40 md:pt-25 pb-50 md:pb-15 md:w-[50%]">
                <div className="w-full flex flex-col gap-2">
                    <h1 className="font-semibold text-5xl font-robotoflex text-slate-950">
                    {heroData?.title_black || "Transformasi Fisik & Mental Melalui"} <span className="font-extrabold text-red-600">{heroData?.title_red || "Tinju Profesional."}</span>
                </h1>
                <p className="text-sm font-notosans p-2">
                    <span className="font-bold text-red-600">{heroData?.desc_red || "Boxing Class"}</span>{heroData?.desc_black || " memiliki latihan privat yang dipersonalisasi untuk membakar kalori, mengasah teknik, dan membangun disiplin. Dari pemula hingga level tanding."}
                </p>
                </div>
                <a href="#program" className="bg-blue-700 text-sm text-slate-200 font-semibold px-4 py-3 rounded-lg w-fit shadow-md font-zalandosans cursor-pointer hover:scale-[1.02] transition duration-200">Mulai Latihan Pertama</a>
            </div>
            <div className="hidden xl:grid w-full">
                <ul className="w-full grid grid-cols-4 gap-6 items-center">
                    {kotak.map((item, index)=> (
                        <li key={index}>
                            <div className={`bg-slate-300/40 ${index == 0 ? 'h-60' : 'h-50'} rounded-xl shadow-lg border border-slate-800/80 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 `}>
                                {index == 0 ? (
                                    <p className="p-4 text-sm font-notosans text-slate-950">Saksikan bagaimana setiap sesi latihan dirancang untuk membangun kekuatan fisik dan mental. Mulai dari pemanasan yang terstruktur, latihan teknik pukulan yang presisi, hingga latihan kekuatan dan koordinasi bersama pelatih profesional yang siap membimbing Anda mencapai performa terbaik.</p>
                                ) : (
                                    <div className="flex flex-col gap-2 p-4">
                                        <p className="text-sm font-notosans font-medium text-red-600">{item.title}</p>
                                        <p className="text-sm font-notosans text-slate-950">{item.desc || item.text}</p>
                                    </div>
                                ) }
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
            </div>
        </section>
    )
}