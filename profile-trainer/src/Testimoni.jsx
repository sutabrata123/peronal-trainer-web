import { useEffect, useState } from "react";
import { supabaseData } from "./function/supabaseData";

export default function Testimoni(){

    // const testimoni = [{mainText: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facere, praesentium.", name: "John Doe", text: "lorem lorem lorem!"}, {mainText: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facere, praesentium.", name: "John Doe", text: "lorem lorem lorem!"}, {mainText: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facere, praesentium.", name: "John Doe", text: "lorem lorem lorem!"}, {mainText: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facere, praesentium.", name: "John Doe", text: "lorem lorem lorem!"}]

    const [testimoniData, setTestimoniData] = useState([]);
    
        useEffect(()=>{
            const fetchData = async()=>{
                const {data, error} = await supabaseData.from("testimoni").select("*").order("id");
    
                if(data && !error){
                    setTestimoniData(data);
                    console.log(`Ini data testimoni: ${JSON.stringify(data)}`);
                }
            }
    
            fetchData();
        },[]);

        const defaultTestimoniData = [{main_text: "...", name: "John Doe", text: "lorem lorem lorem!"}, {main_text: "...", name: "John Doe", text: "lorem lorem lorem!"}, {main_text: "...", name: "John Doe", text: "lorem lorem lorem!"}, {main_text: "...", name: "John Doe", text: "lorem lorem lorem!"}]

        const finalTestimoniData = testimoniData.length > 0 ? testimoniData : defaultTestimoniData;
    

    return(
        <section id="testimoni" className="w-full flex flex-col px-[5%] py-20">
            
            <h1 className="text-slate-900 font-semibold text-4xl text-left py-5 font-robotoflex">Dengarkan Testimoni dari Client Kami</h1>
            <div className="pt-12 overflow-x-auto w-full ">
                <ul className="flex gap-5 w-full snap-x snap-mandatory no-scrollbar">
                    {finalTestimoniData.map((item, index)=> (     
                   <li key={index} className="min-w-[85%] md:min-w-[40%] snap-center">
                    <div className="bg-slate-400/25 rounded-xl">
                        <div className="p-3 bg-blue-900 rounded-t-xl">
                            <div className="bg-[url('/icon/quote.png')] bg-contain bg-no-repeat w-8 h-8"></div>
                        </div>
                        <div className="px-3 bg-blue-900">
                            <p className="text-center text-sm text-slate-100 font-notosans p-3">"{item.main_text}"</p>
                        </div>
                        <div className="grid grid-cols-3 items-center p-3 border rounded-b-xl">
                            <div className="p-2 bg-slate-400/50 border border-slate-500/90 rounded-full col-span-1 place-self-center">
                                <div className="bg-[url('/icon/user.png')] bg-contain bg-no-repeat w-10 h-10"></div>
                            </div>
                            <div className="col-span-2 flex flex-col gap-1">
                                <p className="text-sm font-medium font-notosans">{item.name}</p>
                                <p className="text-sm text-slate-800 font-notosans">{item.text}</p>
                            </div>
                        </div>
                    </div>
                   </li>
                    ))}
                </ul>
            </div>
            

        </section>
    )
}