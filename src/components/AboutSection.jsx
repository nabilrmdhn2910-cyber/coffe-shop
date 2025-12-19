import React from 'react';

const AboutSection = () => {
  return (
    <section id="about" className="py-16 px-4 bg-white">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl font-bold text-center mb-8 text-amber-900">Tentang Kami</h2>
        <div className="space-y-6 text-gray-700 text-lg">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex-shrink-0 w-full md:w-1/3">
              <img
                src="/images/biji-kopi.jpg"
                alt="Biji kopi"
                className="w-full h-48 md:h-56 object-cover rounded-lg shadow-sm"
              />
            </div>
            <div className="w-full md:w-2/3 space-y-4">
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
            </div>
          </div>
          <div className="bg-amber-50 p-6 rounded-lg mt-8">
            <h3 className="text-2xl font-bold text-amber-900 mb-4">Visi & Misi</h3>
            <div className="space-y-3">
              <div>
                <h4 className="font-semibold text-amber-800">Visi:</h4>
                <p>Menjadi coffee shop terkemuka yang memperkenalkan kekayaan kopi Indonesia ke dunia.</p>
              </div>
              <div>
                <h4 className="font-semibold text-amber-800">Misi:</h4>
                <p>Menyajikan kopi berkualitas premium sambil mendukung kesejahteraan petani lokal dan
                kelestarian lingkungan.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;