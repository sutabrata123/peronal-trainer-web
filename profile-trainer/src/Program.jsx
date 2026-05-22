import { useEffect, useState } from "react"
import { supabaseData } from "./function/supabaseData"

export default function Program(){
    // const programs = [{
    //     mainTitle: "Starter", partTitle: "(Single Session)", totalPrice: "1.155.000", sessionPrice: "288.000"
    // }, {
    //     mainTitle: "Pro", partTitle: "(10 Session)", totalPrice: "1.155.000", sessionPrice: "288.000"
    // }, {
    //     mainTitle: "Squad", partTitle: "(Group Session)", totalPrice: "1.155.000", sessionPrice: "288.000"
    // }, ]

    const [programData, setProgramData] = useState([]);

    useEffect(()=>{
        const fetchData = async()=>{
            const {data, error} = await supabaseData.from("programs").select("*").order("id");

            if(data && !error){
                setProgramData(data);
                console.log(`Ini data program: ${JSON.stringify(data)}`);
            }
        }

        fetchData();
    },[]);

    const defaultProgramData = [{
        main_title: "Starter", part_title: "(Single Session)", total_price: "...", session_price: "..."
    }, {
        main_title: "Pro", part_title: "(10 Session)", total_price: "...", session_price: "..."
    }, {
        main_title: "Squad", part_title: "(Group Session)", total_price: "...", session_price: "..."
    }, ]


    const finalProgramData = programData.length > 0 ? programData : defaultProgramData;

    return (
        <section id="program" className="w-full flex flex-col px-[5%] py-20">
            <div>
            <h1 className="text-slate-900 font-semibold text-4xl text-left py-5 font-robotoflex">Ikuti Program Latihan Boxing Utama Kami</h1>
            <p className="text-slate-600 font-monserat max-w-2xl text-left">Investasi terbaik adalah untuk kesehatan Anda. Dapatkan harga lebih hemat dengan mengambil paket sesi jamak atau berlatih bersama tim.</p>
            </div>
            <div className="pt-12">
                <ul className="flex flex-col gap-6 md:grid md:grid-cols-3">
                   {finalProgramData.map((item, index)=> (
                     <li className="hover:shadow-xl hover:-translate-y-2 transition-all duration-300 rounded-xl h-fit">
                        <div className="w-full border rounded-xl flex flex-col gap-5 pt-10 overflow-hidden">
                            <h2 className="font-notosans text-slate-900 text-4xl font-semibold p-5"><span className="font-bold">{item.main_title}</span> {item.part_title}</h2>
                            <p className="font-bold font-notosans text-blue-800/90 text-xl text-center"><span className="font-medium">Rp.</span> {item.total_price}</p>
                            <div className="bg-[#7200FC] p-4">
                                <p className="text-slate-100 font-notosans font-semibold text-xl text-center">Rp {item.session_price}/sesi</p>
                            </div>
                        </div>
                    </li>
                   ))}
                </ul>
            </div>
        </section>
    )
}