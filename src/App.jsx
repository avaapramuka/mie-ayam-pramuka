export default function App() {

  return (
    <div className="min-h-screen bg-white">
      {/* HERO */}
      <section className="bg-gradient-to-r from-yellow-200 to-orange-300 py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-10">
          <div>
            <span className="bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold">
              🍜 Mie Ayam Favorit
            </span>

            <h1 className="text-5xl font-extrabold mt-6 leading-tight">
              Mie Ayam Pramuka by Avaa
            </h1>

            <p className="text-gray-700 mt-4 text-lg">
              Nikmati mie ayam dengan topping melimpah, kuah gurih,
              dan rasa autentik yang bikin balik lagi.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

  <a
    href="https://wa.me/6287775075006"
    target="_blank"
    className="bg-green-500 text-white px-5 py-3 rounded-2xl font-bold hover:scale-105 transition"
  >
    📱 WhatsApp
  </a>

  <a
    href="https://instagram.com/mieayampramuka_depok"
    target="_blank"
    className="bg-pink-500 text-white px-5 py-3 rounded-2xl font-bold hover:scale-105 transition"
  >
    📸 Instagram
  </a>

  <a
    href="https://tiktok.com/@mie.ayam.pramuka.byavaa"
    target="_blank"
    className="bg-black text-white px-5 py-3 rounded-2xl font-bold hover:scale-105 transition"
  >
    🎵 TikTok
  </a>

</div>
          </div>

          <div>
            <img
              src="/mie-ayam.jpg"
              alt="mie ayam"
              className="rounded-[30px] shadow-2xl"
            />
          </div>
        </div>
      </section>

      
      <section className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            
          </h2>
          <p className="text-gray-600 mt-3">
            
          </p>
        </div>

          <section className="max-w-6xl mx-auto py-20 px-6">
  <div className="text-center mb-12">
    <h2 className="text-4xl font-bold">
      Daftar Menu
    </h2>

    <p className="text-gray-600 mt-3">
      Pilihan menu favorit pelanggan kami.
    </p>
  </div>

  <div className="grid md:grid-cols-2 gap-6">

    {/* MENU MIE AYAM */}
    <div className="bg-white p-8 rounded-[30px] shadow-lg">
      <h3 className="text-2xl font-bold mb-5">
        🍜 Menu Mie Ayam
      </h3>

      <div className="space-y-4">
        <div className="flex justify-between border-b pb-2">
          <span>Mie Ayam</span>
          <span>Rp15.000</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span>Mie Ayam Pangsit</span>
          <span>Rp16.000</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span>Mie Ayam Pangsit (3pcs)</span>
          <span>Rp19.000</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span>Mie Ayam Bakso Kecil</span>
          <span>Rp18.000</span>
          </div>

        <div className="flex justify-between border-b pb-2">
          <span>Mie Ayam Bakso Pangsit</span>
          <span>Rp19.000</span>
          </div>

        <div className="flex justify-between border-b pb-2">
          <span>Mie Ayam Bakso Urat</span>
          <span>Rp23.000</span>
          </div>

        <div className="flex justify-between border-b pb-2">
          <span>Mie Ayam Bakso Telur</span>
          <span>Rp23.000</span>
          </div>

        <div className="flex justify-between border-b pb-2">
          <span>Mie Ayam Bakso Isi Daging</span>
          <span>Rp29.000</span>
          </div>    

        <div className="flex justify-between border-b pb-2">
          <span>Mie Ayam Bakso Ceker</span>
          <span>Rp19.000</span>
          </div>

        <div className="flex justify-between border-b pb-2">
          <span>+Yamin</span>
          <span>Rp1.000</span>
          </div>  

      </div>
    </div>

    {/* MENU MIE AYAM */}
    <div className="bg-white p-8 rounded-[30px] shadow-lg">
      <h3 className="text-2xl font-bold mb-5">
        🍜 Menu Chili Oil
      </h3>

      <div className="space-y-4">
        <div className="flex justify-between border-b pb-2">
          <span>Pangsit Chili Oil</span>
          <span>Rp14.000</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span>Mie Chili Oil</span>
          <span>Rp13.000</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span>Mie Ayam Chili Oil</span>
          <span>Rp17.000</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span>Mie Ayam Pangsit Chili Oil</span>
          <span>Rp19.000</span>
          </div>

        <div className="flex justify-between border-b pb-2">
          <span>Mie Ayam Bakso Kecil Chili Oil</span>
          <span>Rp20.000</span>
          </div>

      </div>
    </div>

    {/* MENU BAKSO */}
    <div className="bg-white p-8 rounded-[30px] shadow-lg">
      <h3 className="text-2xl font-bold mb-5">
        🥣 Menu Bakso
      </h3>

      <div className="space-y-4">
        <div className="flex justify-between border-b pb-2">
          <span>Bakso Kecil</span>
          <span>Rp16.000</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span>Bakso Urat</span>
          <span>Rp17.000</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span>Bakso Telur</span>
          <span>Rp17.000</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span>Bakso Isi Daging</span>
          <span>Rp20.000</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span>Tulang Rungu</span>
          <span>+Rp5.000</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span>Tetelan Daging</span>
          <span>+Rp5.000</span>
        </div>

      </div>
    </div>

    {/* MENU PANGSIT */}
    <div className="bg-white p-8 rounded-[30px] shadow-lg">
      <h3 className="text-2xl font-bold mb-5">
        🥟 Menu Pangsit
      </h3>

      <div className="space-y-4">
        <div className="flex justify-between border-b pb-2">
          <span>Pangsit Kuah Doank</span>
          <span>Rp12.000</span>
        </div>

      <div className="flex justify-between border-b pb-2">
          <span>Pangsit Kuah Ayam</span>
          <span>Rp16.000</span>
        </div>
        
      <div className="flex justify-between border-b pb-2">
          <span>Pangsit Kuah Ayam Bakso Kecil</span>
          <span>Rp19.000</span>
        </div>

      <div className="flex justify-between border-b pb-2">
          <span>Pangsit Kuah Ayam Bakso Pangsit</span>
          <span>Rp24.000</span>
        </div>
        
      <div className="flex justify-between border-b pb-2">
          <span>Pangsit Kuah Ayam Bakso Urat</span>
          <span>Rp24.000</span>
        </div>

      <div className="flex justify-between border-b pb-2">
          <span>Pangsit Kuah Ayam Bakso Telur</span>
          <span>Rp24.000</span>
        </div>

      <div className="flex justify-between border-b pb-2">
          <span>Pangsit Kuah Ayam Bakso Isi Daging</span>
          <span>Rp30.000</span>
        </div>
        
      </div>
    </div>

    {/* MENU MINUMAN */}
    <div className="bg-white p-8 rounded-[30px] shadow-lg">
      <h3 className="text-2xl font-bold mb-5">
        🧋 Menu Minuman
      </h3>

      <div className="space-y-4">
        <div className="flex justify-between border-b pb-2">
          <span>Teh Tawar</span>
          <span>Rp2.000</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span>Es Teh Tawar</span>
          <span>Rp3.000</span>
        </div>

         <div className="flex justify-between border-b pb-2">
          <span>Es Teh Manis</span>
          <span>Rp5.000</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span>Teh Manis Hangat</span>
          <span>Rp4.000</span>
        </div>

      <div className="flex justify-between border-b pb-2">
          <span>Air Mineral Botol 600ml</span>
          <span>Rp4.000</span>
        </div>

      <div className="flex justify-between border-b pb-2">
          <span>Teh Botol / S-Tea</span>
          <span>Rp5.000</span>
        </div>

      <div className="flex justify-between border-b pb-2">
          <span>Fruit Tea</span>
          <span>Rp5.000</span>
        </div>

      <div className="flex justify-between border-b pb-2">
          <span>Tebs</span>
          <span>Rp5.000</span>
        </div>

      <div className="flex justify-between border-b pb-2">
          <span>Es Jeruk</span>
          <span>Rp7.000</span>
        </div>

      <div className="flex justify-between border-b pb-2">
          <span>Jeruk Hangat</span>
          <span>Rp7.000</span>
        </div>

      <div className="flex justify-between border-b pb-2">
          <span>Es Batu</span>
          <span>Rp1.000</span>
        </div>

      </div>
    </div>

  </div>
</section>
      </section>
    </div>
  );
}