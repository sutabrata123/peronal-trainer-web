import { useState } from "react";
import { useEffect } from "react";
import { supabaseData } from "./function/supabaseData";

export default function Contact(){
    const [form, setForm] = useState({
    name: "",
    phone: "",
    message: ""
    });

    const handleChangeInput = (e)=>{
    setForm(prev => ({
        ...prev,
        [e.target.name]: e.target.value
    }))
}

    // const number = '6289508984625'
    const [number, setNumber] = useState(6289508984622);
    const [linkMap, setLinkMap] = useState("");

    function handleSendMessage(){

        const message = encodeURIComponent(
                        `Hallo im ${form.name}\n` +
                        `. My number: ${form.phone}\n` +
                        `. "${form.message}"`
                        );

        window.open(`https://wa.me/${number}?text=${message}`, "_blank");
    }

    const handleOpenMap = ()=>{
        window.open(linkMap);
        // https://maps.app.goo.gl/D24k2zZh543Ubm3D7
    }

    
    const [dataContact, setDataContact] = useState([]);

    useEffect(()=>{
        const fetchData = async()=>{
            const {data, error} = await supabaseData.from("contact").select("*").order("id");

            if(data && !error){
                setDataContact(data);
                console.log(`Ini data contact: ${JSON.stringify(data)}`);
            }
        }

        fetchData();
    },[])

    const dataDefaultContact = [{location: "...."}, {time_operasional: "..."}];

    const finalDataContact = dataContact.length > 0 ? dataContact[0] : dataDefaultContact;

    useEffect(()=>{
    if(dataContact.length > 0){
        setNumber(dataContact[0].nomor_hp);
        setLinkMap(dataContact[0].link_map);
    }
}, [dataContact])

    return(
         <section id="contact" className="w-full flex flex-col px-[5%] py-20">
            <div className="">
            <h1 className="text-slate-900 font-semibold text-4xl text-left font-robotoflex py-5">Tanyakan Sesuatu pada Kami</h1>
            <p className="text-slate-600 font-monserat max-w-2xl text-left">
            Punya pertanyaan seputar program latihan atau ingin konsultasi jadwal? Kami siap membantu melangkah bersama Anda.
            </p>
            </div>
            <div className="pt-12 w-full flex flex-col gap-5 md:grid md:grid-cols-2">
                <div className="bg-white border border-slate-200 shadow-sm rounded-xl md:h-full p-3 grid grid-rows-3 gap-4">
                    <div className="row-span-2 rounded-xl overflow-hidden border border-slate-90 group">
                        <iframe className="group-hover:scale-[1.025] transition duration-200 w-full h-full" src={finalDataContact.link_map}  allowfullscreen="true" loading="lazy" referrerpolicy="no-referrer-when-downgrade" onClick={handleOpenMap}></iframe>
                    </div>
                    <div className="row-span-1">
                        <div className="flex flex-col gap-2 p-1">
                            <p className="font-notosans font-medium text-sm text-slate-950">Lokasi & Operasional:</p>
                            <p className="font-notosans font-medium text-sm text-slate-950">Lokasi: <span className="text-slate-800">{finalDataContact.location}</span></p>
                            <p className="font-notosans font-medium text-sm text-slate-950">Jam Operasional: <span className="text-slate-800">{finalDataContact.time_operasional}</span></p>
                        </div>
                        {/* <div>
                            <p>Butuh Balasan Cepat? Hubungi kami via WhatsApp untuk respon instan dan booking jadwal latihan private lebih mudah.</p>
                        </div> */}
                    </div>
                </div>
                <div className="bg-slate-400/5 p-3 border border-slate-90 rounded-xl flex flex-col gap-2">
                    <div className="flex flex-col gap-1">
                        <label htmlFor="" className="font-notosans font-medium text-sm text-slate-950">Nama</label>
                        <input type="text" name="name" value={form.name} onChange={handleChangeInput} placeholder="Masukkan nama anda" className="border border-slate-950/50 rounded-xl p-2  focus:outline focus:outline-slate-600/80" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label htmlFor="" className="font-notosans font-medium text-sm text-slate-950">Nomor HP</label>
                        <input name="phone" className="border border-slate-950/50 rounded-xl p-2 focus:outline focus:outline-slate-600/80" type="text" value={form.phone} onChange={handleChangeInput} placeholder="Masukkan nomor HP anda" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label htmlFor="" className="font-notosans font-medium text-sm text-slate-950">Pesan</label>
                        <input className="border border-slate-950/50 rounded-xl p-2 focus:outline focus:outline-slate-600/80" type="text" name="message" onChange={handleChangeInput} placeholder="Masukkan pesan anda" />
                    </div>
                    <button className="mt-5 bg-blue-600 text-sm text-slate-200 font-semibold px-3 py-3 rounded-lg w-full shadow-md font-zalandosans mx-auto cursor-pointer hover:scale-[1.02] transition duration-200" onClick={handleSendMessage}>Kirim Pesan</button>
                </div>
            </div>
            

        </section>
    )
}