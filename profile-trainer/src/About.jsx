import { useEffect, useState } from "react";
import ComparisonSection from "./ComparisonSection";
import { supabaseData } from "./function/supabaseData";



export default function About(){
    const [aboutBg, setAboutBg] = useState("/picture/aboutbg.png");

useEffect(()=> {
    const fetchData = async()=>{

            const { data, error } = await supabaseData
                .from("about")
                .select("about_bg")
                .limit(1)
                .single();

            if(data && !error){
                setAboutBg(data.about_bg);
                console.log("gambar about:", data.about_bg);
            }

        }

        fetchData();
}, [])

    return(
        <section id="about" className="w-full flex flex-col px-[5%] py-20">
            <h1 className="text-slate-900 font-semibold text-4xl text-left py-5 font-robotoflex">Kami Menyediakan Kelas Boxing Profesional</h1>
            <div className="pt-12 grid grid-rows-1 md:grid-rows-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3 border p-6 rounded-xl text-slate-800">
                <p className=" font-semibold text-xl">"Bosan dengan Rutinitas Gym yang Membosankan?"</p>
                <p className=" text-sm">Bandingkan latihan angkat beban biasa dengan dinamika boxing. Tekankan bahwa di sini mereka tidak hanya olahraga, tapi belajar skill pertahanan diri.</p>
            </div>
            <div className="h-100 rounded-xl bg-cover bg-no-repeat bg-center" style={{ backgroundImage: `url('${aboutBg}')`}}></div>
            </div>
            <div className="">
                <ComparisonSection/>
            </div>
        
            </div>
            

        </section>
    )
}