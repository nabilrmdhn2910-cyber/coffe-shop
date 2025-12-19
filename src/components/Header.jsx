import React, { useState } from 'react';
import { Coffee, Menu, X, ShoppingCart } from 'lucide-react'; // Tambah ShoppingCart

const Header = ({ activeSection, setActiveSection, cartItemsCount, onCartClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'Tentang' },
    { id: 'menu', label: 'Menu' },
    { id: 'contact', label: 'Kontak' }
  ];

  return (
    <header className="bg-amber-900 text-white shadow-lg fixed w-full top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Coffee className="w-8 h-8" />
            <h1 className="text-2xl font-bold">Kopi Nusantara</h1>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex gap-6 items-center">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`hover:text-amber-300 transition ${
                  activeSection === item.id ? 'text-amber-300 font-semibold' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
            
            {/* Cart Button */}
            <button
              onClick={onCartClick}
              className="relative hover:text-amber-300 transition"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={onCartClick}
              className="relative hover:text-amber-300 transition"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartItemsCount}
                </span>
              )}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-3">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setIsMenuOpen(false);
                }}
                className={`text-left hover:text-amber-300 transition ${
                  activeSection === item.id ? 'text-amber-300 font-semibold' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;