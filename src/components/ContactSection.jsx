import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

const instagramUrl = "https://www.instagram.com/nabillramadhannn";
const facebookUrl = "https://www.facebook.com/kopinusantara";
const twitterUrl = "https://twitter.com/rmdhnn 20_";

const ContactSection = () => {
  const [formData, setFormData] = useState({ nama: '', email: '', pesan: '' });
  const [errors, setErrors] = useState({ nama: false, email: false, pesan: false });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: false }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.nama.trim()) newErrors.nama = true;
    if (!formData.email.trim()) newErrors.email = true;
    if (!formData.pesan.trim()) newErrors.pesan = true;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return (
    <section className="py-16 px-4 bg-amber-50">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl font-bold text-center mb-12 text-amber-900">Hubungi Kami</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-amber-700 mt-1" />
              <div>
                <h3 className="font-bold text-lg mb-1">Alamat</h3>
                <p className="text-gray-600">
                  Jl. Kopi Nusantara No. 123<br />
                  Medan, Sumatera Utara 20111
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="w-6 h-6 text-amber-700 mt-1" />
              <div>
                <h3 className="font-bold text-lg mb-1">Telepon</h3>
                <p className="text-gray-600">+62 851-6252-3198</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="w-6 h-6 text-amber-700 mt-1" />
              <div>
                <h3 className="font-bold text-lg mb-1">Email</h3>
                <p className="text-gray-600">info@kopinusantara.com</p>
              </div>
            </div>
            <div className="pt-4">
              <h3 className="font-bold text-lg mb-3">Ikuti Kami</h3>
              <div className="flex gap-4">
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
                  <Instagram className="w-6 h-6 text-amber-700 cursor-pointer hover:text-amber-900" />
                </a>
                <a href={facebookUrl} target="_blank" rel="noopener noreferrer">
                  <Facebook className="w-6 h-6 text-amber-700 cursor-pointer hover:text-amber-900" />
                </a>
                <a href={twitterUrl} target="_blank" rel="noopener noreferrer">
                  <Twitter className="w-6 h-6 text-amber-700 cursor-pointer hover:text-amber-900" />
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="font-bold text-xl mb-4 text-amber-900">Kirim Pesan</h3>
            <div className="space-y-4">
              <div>
                <input
                  type="text"
                  name="nama"
                  placeholder="Nama"
                  value={formData.nama}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-amber-600 ${
                    errors.nama ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                />
                {errors.nama && <p className="text-red-500 text-sm mt-1">Nama tidak boleh kosong!</p>}
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-amber-600 ${
                    errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">Email tidak boleh kosong!</p>}
              </div>
              <div>
                <textarea
                  name="pesan"
                  placeholder="Pesan"
                  rows="4"
                  value={formData.pesan}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-amber-600 ${
                    errors.pesan ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  }`}
                ></textarea>
                {errors.pesan && <p className="text-red-500 text-sm mt-1">Pesan tidak boleh kosong!</p>}
              </div>

              <button
                onClick={(e) => {
                  e.preventDefault();
                  if (validateForm()) {
                    alert('Terima kasih! Pesan Anda telah dikirim.');
                    setFormData({ nama: '', email: '', pesan: '' });
                  }
                }}
                className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold py-3 rounded-lg transition"
              >
                Kirim Pesan
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default ContactSection;