import React from 'react';
import { ShoppingCart, Plus, Minus } from 'lucide-react';

// List menu
const MenuSection = ({ addToCart, cartItems, increaseQuantity, decreaseQuantity }) => {
  const menuItems = [
    { name: 'Espresso', price: 'Rp 15.000', desc: 'Kopi murni dengan rasa kuat', priceNumber: 15000 },
    { name: 'Cappuccino', price: 'Rp 25.000', desc: 'Espresso dengan susu steamed', priceNumber: 25000 },
    { name: 'Kopi Susu Gula Aren', price: 'Rp 20.000', desc: 'Kopi dengan gula aren asli', priceNumber: 20000 },
    { name: 'Americano', price: 'Rp 18.000', desc: 'Espresso dengan air panas', priceNumber: 18000 },
    { name: 'Latte', price: 'Rp 28.000', desc: 'Espresso dengan susu creamy', priceNumber: 28000 },
    { name: 'Kopi Tubruk', price: 'Rp 12.000', desc: 'Kopi tradisional Indonesia', priceNumber: 12000 },
    { name: 'Kopi Susu Aren Wine', price: 'Rp 50.000', desc: 'Kopi dengan tambahan wine terpilih', priceNumber: 50000 },
    { name: 'Mocha', price: 'Rp 30.000', desc: 'Espresso dengan coklat dan susu', priceNumber: 30000 },
    { name: 'Flat White', price: 'Rp 27.000', desc: 'Espresso dengan susu mikrofoam', priceNumber: 27000 },
    { name: 'Affogato', price: 'Rp 35.000', desc: 'Espresso dengan es krim vanila', priceNumber: 35000 },
    { name: 'Cold Brew', price: 'Rp 22.000', desc: 'Kopi diseduh dingin selama 12 jam', priceNumber: 22000 },
    { name: 'Kopi Luwak', price: 'Rp 32.000', desc: 'Kopi eksklusif dari biji luwak', priceNumber: 32000 },
    { name: 'Macchiato', price: 'Rp 26.000', desc: 'Espresso dengan sedikit busa susu', priceNumber: 26000 },
    { name: 'Irish Coffee', price: 'Rp 45.000', desc: 'Kopi dengan whiskey dan krim', priceNumber: 45000 },
    { name: 'Kopi Jahe', price: 'Rp 15.000', desc: 'Kopi dengan sentuhan jahe hangat', priceNumber: 15000 },
  ];

  const menuJusItems = [
    { name: 'Jus Alpukat', price: 'Rp 20.000', desc: 'Jus alpukat segar dengan susu', priceNumber: 20000 },
    { name: 'Jus Mangga', price: 'Rp 18.000', desc: 'Jus mangga manis alami', priceNumber: 18000 },
    { name: 'Jus Jeruk', price: 'Rp 15.000', desc: 'Jus jeruk segar penuh vitamin C', priceNumber: 15000 }, 
    { name: 'Jus Wortel', price: 'Rp 15.000', desc: 'Jus wortel segar dari wortel pilihan', priceNumber: 15000 }, 
    { name: 'Jus Semangka', price: 'Rp 15.000', desc: 'Jus semangka pilihan kaya akan vitamin', priceNumber: 15000 }, 
    { name: 'Jus Buah Naga', price: 'Rp 15.000', desc: 'Jus buah naga segar dan masih frash ', priceNumber: 15000 },
    { name: 'Jus Lemon', price: 'Rp 12.000', desc: 'Jus lemon segar dengan rasa asam menyegarkan', priceNumber: 12000 },
    { name: 'Jus Tomat', price: 'Rp 12.000', desc: 'Jus tomat segar penuh nutrisi', priceNumber: 12000 }, 
    { name: 'Jus Kiwi', price: 'Rp 20.000', desc: 'Jus kiwi segar dengan rasa unik dan menyegarkan', priceNumber: 20000 }, 
  ]

  const menuMakananItems = [
    { name: 'Pisang goreng', price: 'Rp 10.000', desc: 'Pisang goreng renyah dengan taburan gula', priceNumber: 10000 },
    { name: 'Roti Bakar Coklat', price: 'Rp 12.000', desc: 'Roti bakar dengan coklat leleh', priceNumber: 12000 },
    { name: 'Kue Lapis', price: 'Rp 15.000', desc: 'Kue lapis tradisional Indonesia', priceNumber: 15000 }, 
    { name: 'Kue Cubit', price: 'Rp 8.000', desc: 'Kue cubit manis dengan topping meses', priceNumber: 8000 }, 
    { name: 'Donat Kentang', price: 'Rp 10.000', desc: 'Donat kentang lembut dengan gula halus', priceNumber: 10000 },
    { name: 'Pastel', price: 'Rp 12.000', desc: 'Pastel isi sayuran segar dan daging', priceNumber: 12000 },
    { name: 'Risoles', price: 'Rp 12.000', desc: 'Risoles gurih dengan isian sayur dan daging', priceNumber: 12000 },
    { name: 'Lumpia', price: 'Rp 10.000', desc: 'Lumpia renyah dengan isian sayur segar', priceNumber: 10000 },
    { name: 'Kroket', price: 'Rp 15.000', desc: 'Kroket kentang isi daging lezat', priceNumber: 15000 },
  ]
  // Function untuk cek apakah item ada di keranjang
  const getItemQuantity = (itemName) => {
    const cartItem = cartItems.find(item => item.name === itemName);
    return cartItem ? cartItem.quantity : 0;
  };

  return (
    <section id="menu" className="py-16 px-4 bg-amber-50">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-amber-900">Menu Kopi</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item, index) => {
            const quantity = getItemQuantity(item.name);
            
            return (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-amber-900">{item.name}</h3>
                  <span className="text-amber-700 font-semibold">{item.price}</span>
                </div>
                <p className="text-gray-600 mb-4">{item.desc}</p>
                
                {/* Tombol Keranjang atau +/- */}
                {quantity === 0 ? (
                  // Jika belum ada di keranjang, tampilkan tombol "Tambah"
                  <button
                    onClick={() => addToCart(item)}
                    className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold py-2 px-4 rounded-lg transition flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Tambah ke Keranjang
                  </button>
                ) : (
                  // Jika sudah ada di keranjang, tampilkan tombol +/-
                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={() => decreaseQuantity(item.name)}
                      className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition flex items-center justify-center"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    
                    <div className="flex-1 text-center">
                      <span className="text-2xl font-bold text-amber-900">{quantity}</span>
                      <p className="text-xs text-gray-600">di keranjang</p>
                    </div>
                    
                    <button
                      onClick={() => increaseQuantity(item.name)}
                      className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition flex items-center justify-center"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

        {/* Menu Jus */}
        <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 mt-24 text-amber-900">Menu Jus</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuJusItems.map((item, index) => {
            const quantity = getItemQuantity(item.name);
            
            return (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-amber-900">{item.name}</h3>
                  <span className="text-amber-700 font-semibold">{item.price}</span>
                </div>
                <p className="text-gray-600 mb-4">{item.desc}</p>
                
                {/* Tombol Keranjang atau +/- */}
                {quantity === 0 ? (
                  // Jika belum ada di keranjang, tampilkan tombol "Tambah"
                  <button
                    onClick={() => addToCart(item)}
                    className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold py-2 px-4 rounded-lg transition flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Tambah ke Keranjang
                  </button>
                ) : (
                  // Jika sudah ada di keranjang, tampilkan tombol +/-
                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={() => decreaseQuantity(item.name)}
                      className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition flex items-center justify-center"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    
                    <div className="flex-1 text-center">
                      <span className="text-2xl font-bold text-amber-900">{quantity}</span>
                      <p className="text-xs text-gray-600">di keranjang</p>
                    </div>
                    
                    <button
                      onClick={() => increaseQuantity(item.name)}
                      className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition flex items-center justify-center"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Menu Makanan */}
        <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 mt-24 text-amber-900">Menu Makanan</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuMakananItems.map((item, index) => {
            const quantity = getItemQuantity(item.name);
            
            return (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-amber-900">{item.name}</h3>
                  <span className="text-amber-700 font-semibold">{item.price}</span>
                </div>
                <p className="text-gray-600 mb-4">{item.desc}</p>
                
                {/* Tombol Keranjang atau +/- */}
                {quantity === 0 ? (
                  // Jika belum ada di keranjang, tampilkan tombol "Tambah"
                  <button
                    onClick={() => addToCart(item)}
                    className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold py-2 px-4 rounded-lg transition flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Tambah ke Keranjang
                  </button>
                ) : (
                  // Jika sudah ada di keranjang, tampilkan tombol +/-
                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={() => decreaseQuantity(item.name)}
                      className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition flex items-center justify-center"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    
                    <div className="flex-1 text-center">
                      <span className="text-2xl font-bold text-amber-900">{quantity}</span>
                      <p className="text-xs text-gray-600">di keranjang</p>
                    </div>
                    
                    <button
                      onClick={() => increaseQuantity(item.name)}
                      className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition flex items-center justify-center"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;