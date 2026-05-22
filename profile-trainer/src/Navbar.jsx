import { useState } from "react";
import { useEffect } from "react";
import { supabaseData } from "./function/supabaseData";

export default function Navbar(){
    const menuNavbar = [{text: "Home", link: "#"},{text: "Tentang Kami", link: "#about"}, {text: "Keunggulan", link: "#benefit"}, {text: "Program", link: "#program"}, {text: "Testimoni", link: "#testimoni"}, {text: "Contact", link: "#contact"}];

    const [isNavbarOpen, setIsNavbarOpen] = useState(false);
    const [isOpenContact, setIsOpenContact] = useState(true)

    function handleOpenAndCloseNavbar(){
        setIsNavbarOpen((prev)=> !prev);
    }

    function handleCloseContact(){
        setIsOpenContact(false);
    }

    const [numberPhone, setNumberPhone] = useState(null); // Ubah initial state jadi null
    // const number = '6289508984625';
    function handleOpenWhatsapp(){
        window.open(`https://wa.me/${numberPhone}?text="Hallo Saya Ingin ..."`, "_blank")
    }


  useEffect(() => {
  const fetchData = async () => {
    const { data, error } = await supabaseData
      .from("contact")
      .select("nomor_hp") 
      .limit(1)
      .single(); 

    if (error) {
      console.error("Gagal mengambil nomor:", error.message);
      return;
    }

    if (data) {
      console.log(`Ini nomor hp ${JSON.stringify(data.nomor_hp)}`)
      setNumberPhone(data.nomor_hp); 
    }
  };

  // PANGGIL DI SINI (di dalam useEffect)
  fetchData(); 
}, []) // Array dependensi kosong agar hanya jalan sekali saat mount


    return(
        <section className="w-full fixed flex flex-col gap-1 bg-white shadow-md z-12">
            <div className="w-full grid grid-cols-4 px-[5%] py-2 items-center md:grid md:grid-cols-7">
                <div className="md:hidden col-span-1">
                <div className=" bg-[url('/icon/menu.png')] bg-contain bg-no-repeat w-8 h-8 place-self-start" onClick={handleOpenAndCloseNavbar}></div>
                </div>
                <a href="#" className="col-span-2 font-robotoflex font-extrabold text-slate-900 text-2xl text-center md:col-span-2 cursor-pointer">-Boxing Class-</a>
                <ul className="hidden md:grid md:grid-cols-6 md:col-span-5">
                {menuNavbar.map((item, index)=>(
                    <li key={index} className="flex items-center justify-center"><a href={item.link} className="text-slate-900 font-zalandosans text-xs w-fit hover:border-b hover:border-b-red-600 transition duration-200 py-1 hover:font-semibold">{item.text}</a></li>
                ))}
            </ul>
                <div className="md:hidden col-span-1 bg-[url('/icon/wa.png')] bg-contain bg-no-repeat w-8 h-8 place-self-end" onClick={handleOpenWhatsapp}></div>
            </div>
            {isNavbarOpen && (
            <ul className="flex gap-3 px-[5%] overflow-auto py-2 bg-white shadow-md">
                {menuNavbar.map((item, index)=>(
                    <li key={index} className=" border-2 border-slate-900 min-w-fit rounded-lg text-md shadow-xs"><a href={item.link} className="text-slate-900 font-zalandosans font-medium px-2 py-1 rounded-lg">{item.text}</a></li>
                ))}
            </ul>
            )}
            <div className={`hidden md:flex md:flex-col md:gap-2 md:fixed md: right-5 md:bottom-5 w-[20%] lg-[18%] md:items-end z-10 ${isOpenContact ? "translate-x-0" : "translate-x-100"} transition duration-300`}>
                <button className="text-xs font-notosans font-medium  bg-white text-slate-800 border p-1 px-2 rounded-xl cursor-pointer hover:border-slate-100 hover:bg-slate-800 hover:text-slate-100 transition duration-200" onClick={handleCloseContact}>Tutup</button>
                <div className="p-4 bg-white text-slate-800 rounded-xl border ">
                    <p className="font-notosans text-sm">Ingin belajar tinju bersama pelatih profesional serta latihan yang terarah bersama <span className="text-red-600">Boxing Class</span> ?</p>
                </div>

                <a href={`https://wa.me/${numberPhone}?text="Hallo Saya Ingin ..."`} className="border bg-slate-100 rounded-full p-2 shadow-xl cursor-pointer hover:scale-[1.02] transition duration-200">
                    <div className="bg-[url('/icon/whatsapp-overlay.png')] bg-contain bg-no-repeat h-10 w-10"></div>
                </a>
            </div>
            
        </section>
    )
}