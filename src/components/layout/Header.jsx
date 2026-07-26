import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Phone, Menu, X, ChevronDown, Award, Sparkles, Truck, ShieldCheck, Flame } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import logo from '../../assets/images/logo.png';

function Header() {
  const { totalItemCount, setIsCartOpen } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCorporateOpen, setIsCorporateOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Notification Bar */}
      <div className="bg-gradient-to-r from-red-950 via-red-900 to-zinc-950 text-red-100 text-xs py-2 px-4 border-b border-red-800/30">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 font-medium">
              <Truck className="w-3.5 h-3.5 text-red-400" />
              1.000 TL Üzeri Siparişlerde <strong className="text-amber-400">Ücretsiz Soğuk Zincir Teslimat</strong>
            </span>
            <span className="hidden md:flex items-center gap-1.5 text-zinc-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              %100 Yerli Besi & Helal Kesim Garantisi
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a href="tel:4440426" className="flex items-center gap-1.5 hover:text-amber-400 transition">
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-bold">444 0 HAN (426)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/80 px-4 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative p-1 rounded-xl bg-gradient-to-br from-red-600/30 to-amber-500/20 border border-red-500/30 group-hover:border-red-500 transition duration-300">
              <img src={logo} alt="Yılmazlar Han-Et Logo" className="h-10 md:h-12 w-auto object-contain" />
            </div>
            <div>
              <span className="text-xl md:text-2xl font-extrabold tracking-tight text-white flex items-center gap-1">
                HAN-ET <Flame className="w-4 h-4 text-red-500 fill-red-500 inline animate-pulse" />
              </span>
              <span className="text-[10px] text-amber-500 font-semibold tracking-widest block uppercase -mt-1">
                Gurme Et & Kasap
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-zinc-300">
            <Link
              to="/"
              className={`hover:text-red-500 transition py-1 border-b-2 ${
                isActive('/') ? 'text-red-500 border-red-500' : 'border-transparent'
              }`}
            >
              Anasayfa
            </Link>

            {/* Kurumsal Dropdown */}
            <div className="relative group">
              <button
                className={`flex items-center gap-1 hover:text-red-500 transition py-1 border-b-2 ${
                  location.pathname.startsWith('/kurumsal') ? 'text-red-500 border-red-500' : 'border-transparent'
                }`}
              >
                Kurumsal
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180 text-zinc-400" />
              </button>

              <div className="absolute left-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="w-56 bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl overflow-hidden p-1.5 space-y-1">
                  <Link
                    to="/kurumsal/hakkimizda"
                    className="block px-4 py-2.5 rounded-lg text-sm text-zinc-300 hover:text-white hover:bg-red-600/20 transition"
                  >
                    🏢 Hakkımızda
                  </Link>
                  <Link
                    to="/kurumsal/misyon-vizyon"
                    className="block px-4 py-2.5 rounded-lg text-sm text-zinc-300 hover:text-white hover:bg-red-600/20 transition"
                  >
                    🎯 Misyon & Vizyon
                  </Link>
                  <Link
                    to="/kurumsal/gida-guvenligi"
                    className="block px-4 py-2.5 rounded-lg text-sm text-zinc-300 hover:text-white hover:bg-red-600/20 transition"
                  >
                    🛡️ Gıda Güvenliği & Hijyen
                  </Link>
                  <Link
                    to="/kurumsal/insan-kaynaklari"
                    className="block px-4 py-2.5 rounded-lg text-sm text-zinc-300 hover:text-white hover:bg-red-600/20 transition"
                  >
                    👥 İnsan Kaynakları
                  </Link>
                </div>
              </div>
            </div>

            <Link
              to="/urunler"
              className={`hover:text-red-500 transition py-1 border-b-2 flex items-center gap-1.5 ${
                isActive('/urunler') ? 'text-red-500 border-red-500' : 'border-transparent'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Ürünlerimiz
            </Link>

            <Link
              to="/et-kesim-rehberi"
              className={`hover:text-red-500 transition py-1 border-b-2 ${
                isActive('/et-kesim-rehberi') ? 'text-red-500 border-red-500' : 'border-transparent'
              }`}
            >
              Et Kesim Rehberi
            </Link>

            <Link
              to="/sertifikalar"
              className={`hover:text-red-500 transition py-1 border-b-2 ${
                isActive('/sertifikalar') ? 'text-red-500 border-red-500' : 'border-transparent'
              }`}
            >
              Sertifikalar
            </Link>

            <Link
              to="/iletisim"
              className={`hover:text-red-500 transition py-1 border-b-2 ${
                isActive('/iletisim') ? 'text-red-500 border-red-500' : 'border-transparent'
              }`}
            >
              İletişim
            </Link>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold transition flex items-center gap-2 shadow-lg shadow-red-900/30 group"
              title="Alışveriş Sepeti"
            >
              <ShoppingBag className="w-5 h-5 transition-transform group-hover:scale-110" />
              <span className="hidden sm:inline text-xs">Sepetim</span>
              {totalItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-amber-400 text-zinc-950 text-xs font-extrabold w-5 h-5 rounded-full flex items-center justify-center border-2 border-zinc-950 animate-pulse">
                  {totalItemCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-zinc-300 hover:text-white bg-zinc-900 rounded-lg border border-zinc-800"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-zinc-950 border-b border-zinc-800 px-6 py-6 space-y-4 text-zinc-300">
          <Link
            to="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block font-semibold py-2 hover:text-red-500 border-b border-zinc-900"
          >
            Anasayfa
          </Link>

          <div>
            <button
              onClick={() => setIsCorporateOpen(!isCorporateOpen)}
              className="flex items-center justify-between w-full font-semibold py-2 hover:text-red-500 border-b border-zinc-900"
            >
              Kurumsal
              <ChevronDown className={`w-4 h-4 transform ${isCorporateOpen ? 'rotate-180' : ''}`} />
            </button>
            {isCorporateOpen && (
              <div className="pl-4 space-y-2 pt-2 text-sm text-zinc-400">
                <Link to="/kurumsal/hakkimizda" onClick={() => setIsMobileMenuOpen(false)} className="block py-1">
                  Hakkımızda
                </Link>
                <Link to="/kurumsal/misyon-vizyon" onClick={() => setIsMobileMenuOpen(false)} className="block py-1">
                  Misyon & Vizyon
                </Link>
                <Link to="/kurumsal/gida-guvenligi" onClick={() => setIsMobileMenuOpen(false)} className="block py-1">
                  Gıda Güvenliği
                </Link>
                <Link to="/kurumsal/insan-kaynaklari" onClick={() => setIsMobileMenuOpen(false)} className="block py-1">
                  İnsan Kaynakları
                </Link>
              </div>
            )}
          </div>

          <Link
            to="/urunler"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block font-semibold py-2 hover:text-red-500 border-b border-zinc-900"
          >
            Ürünlerimiz
          </Link>

          <Link
            to="/et-kesim-rehberi"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block font-semibold py-2 hover:text-red-500 border-b border-zinc-900"
          >
            Et Kesim Rehberi
          </Link>

          <Link
            to="/sertifikalar"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block font-semibold py-2 hover:text-red-500 border-b border-zinc-900"
          >
            Sertifikalar
          </Link>

          <Link
            to="/iletisim"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block font-semibold py-2 hover:text-red-500 border-b border-zinc-900"
          >
            İletişim
          </Link>
        </div>
      )}
    </header>
  );
}

export default Header;
