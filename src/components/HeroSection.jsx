import React from 'react';
import { Coffee } from 'lucide-react';

const HeroSection = ({ setActiveSection }) => {
  // Signature Menu - 4 items premium pilihan
  const signatureMenu = [
    {
      name: 'Kopi Susu Gula Aren',
      price: 'Rp 12.000',
      desc: 'Biji Kopi Pilihan Dengan Gula Aren Asli',
      rating: '⭐⭐⭐⭐⭐'
    },
    {
      name: 'Kopi Susu Aren Wine',
      price: 'Rp 50.000',
      desc: 'Kopi spesial dengan tambahan wine terpilih',
      rating: '⭐⭐⭐⭐⭐'
    },
    {
      name: 'Latte Signature',
      price: 'Rp 28.000',
      desc: 'Espresso dengan susu creamy dan aroma sempurna',
      rating: '⭐⭐⭐⭐'
    },
    {
      name: 'Kue Lapis',
      price: 'Rp 15.000',
      desc: 'Kue lapis tradisional Indonesia',
      rating: '⭐⭐⭐⭐⭐'
    }
  ];

  return (
    <section id="home" className="bg-gradient-to-br from-amber-800 to-amber-900 text-white py-36 px-4">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold mt-2">Selamat Datang di Kopi Nusantara</h2>
        <p className="text-xl mb-8">Nikmati kopi pilihan terbaik dari seluruh nusantara</p>
        <button
          onClick={() => setActiveSection('menu')}
          className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-8 rounded-full transition"        >
          Lihat Menu
        </button>
        {/* Coffee Logo */}
        <div className="flex justify-center mt-36">
          <Coffee className="w-24 h-24 text-amber-300 animate-bounce" />
        </div>
        <div>
          <h3>
            <em className="text-amber-200">"Kopi Nusantara - Setiap Cangkir, Cerita dari Tanah Air"</em>
          </h3>
          <p className="text-gray mt-4">
            Menyajikan kopi berkualitas tinggi dari berbagai daerah di Indonesia dengan cita rasa
            autentik dan pengalaman yang tak terlupakan.
          </p>
          <p>
            Di Kopi Nusantara, menyediakan layanan terbaik untuk para konsumen
            kami dengan berbagai pilihan kopi spesial dari berbagai daerah di Indonesia. Selain itu,
            kami menyediakan tempat yang nyaman untuk bersantai, bekerja, atau berkumpul bersama teman dan keluarga atau bersama pasangan tercinta anda❤️🤩.
          </p>
        </div>
      </div>

      {/* About */}
      <div className="container mx-auto max-w-6xl mt-40">
        <h2 className="text-4xl font-bold text-center mb-12 text-amber-100">Tentang Kami</h2>
        <div className="space-y-6 text-white text-lg">
          <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="flex-shrink-0 w-full md:w-1/3" style={{ marginTop: '10px', marginLeft: '1px' }}>
              <img
                src="/images/biji-kopi.jpg"
                alt="Biji kopi"
                className="w-full h-49 md:h-56 object-cover rounded-lg shadow-sm"
              />
          </div>
            <div className="w-full md:w-2/3 space-y-4 text-left">
              <p>
                Kopi Nusantara didirikan pada tahun 2020 dengan misi menghadirkan kopi berkualitas tinggi
                dari berbagai daerah di Indonesia. Kami percaya bahwa setiap cangkir kopi memiliki cerita
                unik yang patut dinikmati.
              </p>
              <p>
                Biji kopi kami dipilih langsung dari petani lokal di berbagai daerah seperti Aceh, Toraja,
                Flores, dan Papua. Kami berkomitmen untuk mendukung petani kopi lokal dan menjaga
                kelestarian lingkungan.
              </p>
              <div className="bg-white/10 border border-amber-200/20 p-6 rounded-lg mt-8">
                <h3 className="text-2xl font-bold text-amber-100 mb-4">Visi & Misi</h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-amber-100">Visi:</h4>
                    <p className="space-y-6 text-amber-200 text-lg">Menjadi coffee shop terkemuka yang memperkenalkan kekayaan kopi Indonesia ke dunia.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-amber-100">Misi:</h4>
                    <p className="space-y-6 text-amber-200 text-lg">Menyajikan kopi berkualitas premium sambil mendukung kesejahteraan petani lokal dan
                    kelestarian lingkungan.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Menu Section */}
      <div className="container mx-auto max-w-6xl mt-80">
        <h3 className="text-4xl font-bold text-center mb-12 text-amber-100">Menu Signature Kami</h3>
        <p className='space-y-6 text-white-700 text-lg mb-10'>
          Dibawah ini adalah menu signature dari caffe ini di mana tim kami sudah melakukan 
          beberapa reset dari berbagai tempat di nusantara untuk mendapatkan cita rasa terbaik
          yang bisa kami sajikan kepada para pelanggan setia kami.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {signatureMenu.map((item, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-amber-200/30 hover:bg-white/20 transition cursor-pointer transform hover:scale-105">
              <div className="text-amber-100 mb-2">{item.rating}</div>
              <h4 className="text-xl font-bold text-amber-100 mb-2">{item.name}</h4>
              <p className="text-amber-50 text-sm mb-4">{item.desc}</p>
              <p className="text-2xl font-bold text-amber-300">{item.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;