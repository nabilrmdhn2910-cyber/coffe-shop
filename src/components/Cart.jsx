import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingCart } from 'lucide-react';

const Cart = ({ 
  isOpen, 
  onClose, 
  cartItems, 
  increaseQuantity, 
  decreaseQuantity, 
  removeFromCart, 
  clearCart,
  totalPrice 
}) => {
  
  // Format harga ke Rupiah
  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  // Handle checkout
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Keranjang masih kosong!');
      return;
    }
    
    // Buat pesan WhatsApp
    let message = '*PESANAN KOPI NUSANTARA*\n\n';
    cartItems.forEach(item => {
      const itemTotal = parseInt(item.price.replace(/[^0-9]/g, '')) * item.quantity;
      message += `${item.name}\n`;
      message += `${item.quantity}x ${item.price} = ${formatPrice(itemTotal)}\n\n`;
    });
    message += `*Total: ${formatPrice(totalPrice)}*`;
    
    // Encode untuk WhatsApp
    const whatsappUrl = `https://wa.me/6285162523198?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar Cart */}
      <div 
        className={`fixed top-0 right-0 h-full w-full md:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="bg-amber-900 text-white p-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-6 h-6" />
            <h2 className="text-xl font-bold">Keranjang Belanja</h2>
          </div>
          <button 
            onClick={onClose}
            className="hover:bg-amber-800 p-2 rounded-full transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4" style={{ height: 'calc(100vh - 240px)' }}>
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <ShoppingCart className="w-24 h-24 mb-4" />
              <p className="text-lg">Keranjang masih kosong</p>
            </div> 
          ) : (
            <div className="space-y-4">
              {cartItems.map((item, index) => {
                const itemTotal = parseInt(item.price.replace(/[^0-9]/g, '')) * item.quantity;
                
                return (
                  <div key={index} className="bg-amber-50 rounded-lg p-4 shadow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-amber-900">{item.name}</h3>
                      <button
                        onClick={() => removeFromCart(item.name)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-3">{item.price} / pcs</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => decreaseQuantity(item.name)}
                          className="bg-red-500 hover:bg-red-600 text-white p-1 rounded"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        
                        <span className="font-bold text-lg w-8 text-center">{item.quantity}</span>
                        
                        <button
                          onClick={() => increaseQuantity(item.name)}
                          className="bg-green-500 hover:bg-green-600 text-white p-1 rounded"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <span className="font-bold text-amber-900">
                        {formatPrice(itemTotal)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-gray-200 p-4 bg-white">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold">Total:</span>
              <span className="text-2xl font-bold text-amber-900">
                {formatPrice(totalPrice)}
              </span>
            </div>
            
            <div className="space-y-2">
              <button
                onClick={handleCheckout}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition"
              >
                Checkout via WhatsApp
              </button>
              
              <button
                onClick={clearCart}
                className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded-lg transition"
              >
                Kosongkan Keranjang
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;