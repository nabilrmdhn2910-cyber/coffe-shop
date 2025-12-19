import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import Cart from './components/Cart'; // Import Cart baru

function App() {
  const [activeSection, setActiveSection] = useState('home');

  // ==========================================
  // STATE UNTUK KERANJANG - LETAKKAN DI SINI
  // ==========================================
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Function untuk menambah item ke keranjang
  const addToCart = (item) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(cartItem => cartItem.name === item.name);
      
      if (existingItem) {
        // Jika item sudah ada, tambah quantity
        return prevItems.map(cartItem =>
          cartItem.name === item.name
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        // Jika item baru, tambahkan dengan quantity 1
        return [...prevItems, { ...item, quantity: 1 }];
      } 
    });
  };

  // Function untuk mengurangi quantity item
  const decreaseQuantity = (itemName) => {
    setCartItems(prevItems => {
      return prevItems.map(cartItem => {
        if (cartItem.name === itemName) {
          const newQuantity = cartItem.quantity - 1;
          return newQuantity > 0 
            ? { ...cartItem, quantity: newQuantity }
            : cartItem;
        }
        return cartItem;
      }).filter(cartItem => cartItem.quantity > 0);
    });
  };

  // Function untuk menambah quantity item
  const increaseQuantity = (itemName) => {
    setCartItems(prevItems => {
      return prevItems.map(cartItem =>
        cartItem.name === itemName
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      );
    });
  };

  // Function untuk hapus item dari keranjang
  const removeFromCart = (itemName) => {
    setCartItems(prevItems => prevItems.filter(item => item.name !== itemName));
  };

  // Function untuk clear semua keranjang
  const clearCart = () => {
    setCartItems([]);
  };

  // Hitung total harga
  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      const price = parseInt(item.price.replace(/[^0-9]/g, ''));
      return total + (price * item.quantity);
    }, 0);
  };

  // Hitung total item
  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };
  
  return (
    <div className="min-h-screen bg-white">
      <Header 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        cartItemsCount={getTotalItems()}
        onCartClick={() => setIsCartOpen(true)}
      />
      
      <div className="pt-16"> 
        {activeSection === 'home' && <HeroSection setActiveSection={setActiveSection} />}
        {activeSection === 'menu' && (
          <MenuSection 
            addToCart={addToCart}
            cartItems={cartItems}
            increaseQuantity={increaseQuantity}
            decreaseQuantity={decreaseQuantity}
          />
        )}
        {activeSection === 'about' && <AboutSection />}
        {activeSection === 'contact' && <ContactSection />}
      </div>

      {/* Cart Sidebar */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
        totalPrice={getTotalPrice()}
      />

      <Footer setActiveSection={setActiveSection} />
    </div>
    
  );
}

export default App;