import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, ShieldCheck, Award, ArrowRight, Truck, Clock } from 'lucide-react';
import heroImage from '../../assets/images/hero.jpg';

function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center bg-zinc-950 overflow-hidden border-b border-zinc-800">
      {/* Background Image with Dark Vignette Gradient */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-zinc-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/60" />
      </div>

      {/* Decorative Glow Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20 w-full">
        <div className="max-w-2xl space-y-8">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-950/80 border border-red-800/50 rounded-full text-xs font-bold text-red-300 shadow-xl backdrop-blur-md">
            <Flame className="w-4 h-4 text-amber-400 fill-amber-400 animate-pulse" />
            <span>%100 Yerli Besi & 28 Gün Olgunlaştırılmış Gurme Etler</span>
          </div>

          {/* Hero Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
              Çiftlikten Sofranıza <br />
              <span className="gold-gradient-text">Kusursuz Lezzet</span> & Tazelik
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 font-normal leading-relaxed max-w-xl">
              Yılmazlar Han-Et güvencesiyle Balıkesir ve Trakya’nın hijyenik çiftliklerinden sofranıza uzanan, veterinere onaylı %100 helal kesim gurme et ürünleri.
            </p>
          </div>

          {/* Action CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              to="/urunler"
              className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-extrabold rounded-xl shadow-2xl shadow-red-950/60 flex items-center gap-3 transition transform hover:-translate-y-0.5"
            >
              Ürünlerimizi İnceleyin
              <ArrowRight className="w-5 h-5 text-amber-300" />
            </Link>

            <Link
              to="/et-kesim-rehberi"
              className="px-8 py-4 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 hover:border-zinc-700 font-bold rounded-xl transition flex items-center gap-2 backdrop-blur-md"
            >
              Et Kesim Rehberi
            </Link>
          </div>

          {/* Feature Highlights Grid */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-zinc-800/80">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-red-600/10 border border-red-600/20 text-red-500 rounded-xl">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold text-white">Soğuk Zincir</h4>
                <p className="text-[11px] text-zinc-400">+2°C Muhafaza</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold text-white">Helal Kesim</h4>
                <p className="text-[11px] text-zinc-400">Veteriner Onaylı</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold text-white">30+ Yıl</h4>
                <p className="text-[11px] text-zinc-400">Tecrübe & Güven</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
