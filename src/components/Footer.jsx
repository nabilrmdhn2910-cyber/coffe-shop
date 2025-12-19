import React from 'react';
import { Instagram, Facebook, Twitter} from 'lucide-react';

const Footer = ({ setActiveSection }) => {
  const instagramUrl = "https://www.instagram.com/nabillramadhannn";
  const facebookUrl = "https://www.facebook.com/kopinusantara";
  const twitterUrl = "https://twitter.com/rmdhnn";
  const year = new Date().getFullYear();

  return (
    <footer className="bg-amber-900 text-white py-6 px-4">
      <div className="container mx-auto px-4">
        <div className="md:flex md:items-start md:justify-between">
          {/* Left: vertical navigation */}
          <div className="mb-6 md:mb-0 md:w-1/3 text-left">
            <nav aria-label="Footer navigation">
              <ul className="flex flex-col gap-1 text-sm text-amber-200">
                <li>
                  <a
                    href="#home"
                    className="hover:underline"
                    onClick={(e) => { e.preventDefault(); setActiveSection && setActiveSection('home'); }}
                  >Home</a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="hover:underline"
                    onClick={(e) => { e.preventDefault(); setActiveSection && setActiveSection('about'); }}
                  >Tentang</a>
                </li>
                <li>
                  <a
                    href="#menu"
                    className="hover:underline"
                    onClick={(e) => { e.preventDefault(); setActiveSection && setActiveSection('menu'); }}
                  >Menu</a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="hover:underline"
                    onClick={(e) => { e.preventDefault(); setActiveSection && setActiveSection('contact'); }}
                  >Kontak</a>
                </li>
              </ul>
            </nav>
          </div>


          {/* Center: paragraph text (moved from left) */}
          <div className="md:w-1/3 flex justify-center items-center text-center mb-6 md:mb-0">
            <div>
              <p className="text-white">&copy; {year} Kopi Nusantara.</p>
              <p className="mt-1 text-amber-300">Menyajikan kopi terbaik dari seluruh nusantara</p>
            </div>
          </div>

          {/* Right: social icons */}
          <div className="flex flex-col items-center md:items-end md:w-1/3">
            <div className="flex gap-6 mb-3 mr-6">
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
                <Instagram
                  className="w-6 h-6 text-amber-300 cursor-pointer hover:text-white transition transform"
                  title="Follow us on Instagram"
                />
              </a>
              <a href={facebookUrl} target="_blank" rel="noopener noreferrer">
                <Facebook
                  className="w-6 h-6 text-amber-300 cursor-pointer hover:text-white transition transform"
                  title="Follow us on Facebook"
                />
              </a>
              <a href={twitterUrl} target="_blank" rel="noopener noreferrer">
                <Twitter
                  className="w-6 h-6 text-amber-300 cursor-pointer hover:text-white transition transform"
                  title="Follow us on Twitter"
                />
              </a>
            </div>
            <p className="text-amber-200 text-sm">Follow kami di media sosial</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;