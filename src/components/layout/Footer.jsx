import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, Phone, Mail, MapPin, ShieldCheck, Heart, Instagram, Facebook, Twitter, Truck } from 'lucide-react';
import logo from '../../assets/images/logo.png';

function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-400 border-t border-zinc-900 pt-16 pb-8 text-xs">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <img src={logo} alt="Han-Et Logo" className="h-10 w-auto" />
              <div>
                <span className="text-xl font-extrabold text-white tracking-tight flex items-center gap-1">
                  HAN-ET <Flame className="w-4 h-4 text-red-500 fill-red-500" />
                </span>
                <span className="text-[10px] text-amber-500 font-semibold tracking-widest block uppercase">
                  Gurme Et & Kasap
                </span>
              </div>
            </Link>

            <p className="text-zinc-400 leading-relaxed">
              1994'ten beri Balıkesir ve Trakya'nın en taze, %100 helal ve hijyenik et çeşitlerini sofralarınıza ulaştırıyoruz.
            </p>

            <div className="flex gap-3 text-zinc-300">
              <a href="#" className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg hover:text-red-500 transition">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg hover:text-red-500 transition">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg hover:text-red-500 transition">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Hızlı Erişim</h4>
            <ul className="space-y-2 text-zinc-400">
              <li><Link to="/" className="hover:text-red-500 transition">Anasayfa</Link></li>
              <li><Link to="/urunler" className="hover:text-red-500 transition">Ürün Kataloğumuz</Link></li>
              <li><Link to="/et-kesim-rehberi" className="hover:text-red-500 transition">Et Kesim Rehberi</Link></li>
              <li><Link to="/sertifikalar" className="hover:text-red-500 transition">Sertifikalarımız</Link></li>
              <li><Link to="/iletisim" className="hover:text-red-500 transition">İletişim & Şubeler</Link></li>
            </ul>
          </div>

          {/* Kurumsal */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Kurumsal</h4>
            <ul className="space-y-2 text-zinc-400">
              <li><Link to="/kurumsal/hakkimizda" className="hover:text-red-500 transition">Hakkımızda</Link></li>
              <li><Link to="/kurumsal/misyon-vizyon" className="hover:text-red-500 transition">Misyon & Vizyon</Link></li>
              <li><Link to="/kurumsal/gida-guvenligi" className="hover:text-red-500 transition">Gıda Güvenliği & Hijyen</Link></li>
              <li><Link to="/kurumsal/insan-kaynaklari" className="hover:text-red-500 transition">İnsan Kaynakları</Link></li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Müşteri Destek</h4>
            <div className="space-y-2 text-zinc-400">
              <p className="flex items-center gap-2 font-bold text-amber-400">
                <Phone className="w-4 h-4" /> 444 0 HAN (426)
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-zinc-500" /> siparis@han-et.com.tr
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" /> Balıkesir Kasaplar Çarşısı No:42
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-zinc-500">
          <p>© 2026 Yılmazlar Han-Et. Tüm hakları saklıdır.</p>
          <div className="flex gap-4">
            <span className="hover:text-zinc-300 transition cursor-pointer">Gizlilik Politikası</span>
            <span className="hover:text-zinc-300 transition cursor-pointer">KVKK Aydınlatma Metni</span>
            <span className="hover:text-zinc-300 transition cursor-pointer">Mesafeli Satış Sözleşmesi</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;