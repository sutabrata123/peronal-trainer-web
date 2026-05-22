import { useEffect, useState } from "react"
import { supabaseData } from "./function/supabaseData";


export default function Footer(){

    const [number, setNumber] = useState(null);

    useEffect(()=>{
        const fetchData = async()=>{
            const {data, error} = await supabaseData.from("contact").select("nomor_hp").limit(1).single();

            if(data && !error){
                console.log(`Ini data number footer: ${JSON.stringify(data.nomor_hp)}`)
                setNumber(data.nomor_hp);
            } else {
                console.log(`There is an error footer number: ${error.message}`)
            }
        }

        fetchData();
    },[]);


    return(
        <section className="bg-slate-950 pt-10 flex flex-col gap-5">
            <div className="py-5 flex flex-col gap-2 py-3">
            <h1 className="font-robotoflex font-extrabold text-slate-100/20 text-5xl text-center ">-Boxing Class-</h1>
            <p className="font-notosans text-center text-slate-100/20 text-sm font-light">"Disiplin adalah jembatan antara tujuan dan pencapaian. Mari bangun disiplin itu di ring tinju."</p>
            </div>
            <div className="px-[5%] grid grid-cols-2 grid-rows-1 grid-flow-row gap-8 md:grid-cols-4 md:gap-2">
                <div className="flex flex-col gap-4">
                    <p className="text-slate-100/60 font-medium font-notosans text-xs">Menu Website</p>
                    <ul className="text-slate-100/70 text-sm flex flex-col gap-2">
                        <li className="w-fit"><a href="#" className="">Beranda</a></li>
                        <li className="w-fit"><a href="#">Tentang Kami</a></li>
                        <li className="w-fit"><a href="#">Keunggulan</a></li>
                        <li className="w-fit"><a href="#">Program</a></li>
                        <li className="w-fit"><a href="#">Testimoni</a></li>
                        <li className="w-fit"><a href="#">Contact</a></li>
                    </ul>
                </div>
                <div className="flex flex-col gap-4">
                    <p className="text-slate-100/60 font-notosans text-xs font-medium">Media Sosial</p>
                    <ul className="text-slate-100/70 text-sm flex flex-col gap-2">
                        <li className="w-fit"><a href="#" className="flex gap-1 items-center">
                            <div className="bg-[url('/icon/tiktok.png')] bg-contain bg-no-repeat w-5 h-5"></div>
                            <p>Tiktok</p>
                            </a></li>
                        <li className="w-fit"><a href="https://www.instagram.com/sutabrata._" className="flex gap-1 items-center">
                            <div className="bg-[url('/icon/instagram.png')] bg-contain bg-no-repeat w-5 h-5"></div>
                            <p className="">sutabrata._</p>
                            </a></li>
                        <li className="w-fit"><a href="#" className="flex gap-1 items-center">
                            <div className="bg-[url('/icon/facebook.png')] bg-contain bg-no-repeat w-5 h-5"></div>
                            <p>Facebook</p>
                            </a></li>
                    </ul>
                </div>
                <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
                    <p className="text-slate-100/60 font-medium font-notosans text-xs">Contact</p>
                    <ul className="text-slate-100/70 text-sm  flex flex-col gap-2">
                        <li className="w-fit"><a href={`https://wa.me/${number}?text="Hallo Saya Ingin ..."`} className="flex gap-1 items-center">
                            <div className="bg-[url('/icon/wa-footer.png')] bg-contain bg-no-repeat w-5 h-5"></div>
                            <p>Whatsapp</p>
                            </a></li>
                        <li className="w-fit"><a href="#" className="flex gap-1 items-center">
                            <div className="bg-[url('/icon/email.png')] bg-contain bg-no-repeat w-5 h-5"></div>
                            <a href="mailto:suta.brata@student.undiksha.ac.id">suta.brata@student.undiksha.ac.id</a>
                            </a></li>
                    </ul>
                </div>
                <div className="col-span-1 flex flex-col gap-4">
                    <p className="text-slate-100/60 font-notosans text-xs font-medium">Resume/CV Saya</p>
                    <ul className="text-slate-100/70 text-sm flex flex-col gap-1">
                        <li className="w-fit"><a href="#">Resume/CV</a></li>
                    </ul>
                </div>
            </div>
            <div className="bg-slate-900">
                <p className="text-xs text-slate-100/50 font-notosans text-center p-3">@Copyright Website 2026</p>
            </div>
        </section>
    )
}