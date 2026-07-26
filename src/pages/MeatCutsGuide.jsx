import React, { useState } from 'react';
import { MEAT_CUTS_GUIDE, PRODUCTS_DATA } from '../data/productsData';
import { Flame, Utensils, Info, CheckCircle2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ProductQuickViewModal from '../components/ui/ProductQuickViewModal';

export default function MeatCutsGuide() {
  const [activeAnimal, setActiveAnimal] = useState('dana');
  const [selectedModalProduct, setSelectedModalProduct] = useState(null);
  const { addToCart } = useCart();

  const currentCuts = MEAT_CUTS_GUIDE[activeAnimal] || [];

  return (
    <div className="bg-zinc-950 text-zinc-100 min-h-screen py-16 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-950/80 border border-red-800/50 rounded-full text-xs font-bold text-red-400">
            <Flame className="w-3.5 h-3.5 fill-red-400" /> Kasap Rehberi & Pişirme İpuçları
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white">
            İdeal Et Kesim ve <span className="gold-gradient-text">Pişirme Rehberi</span>
          </h1>
          <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
            Hangi et nereden çıkar, en lezzetli nasıl pişirilir? Han-Et uzman kasaplarından ideal tarifler ve kesim özellikleri.
          </p>
        </div>

        {/* Animal Selector Tabs */}
        <div className="flex justify-center gap-4">
          <button
            onClick={() => setActiveAnimal('dana')}
            className={`px-8 py-3.5 rounded-xl font-bold text-sm transition flex items-center gap-2 border ${
              activeAnimal === 'dana'
                ? 'bg-red-600 text-white border-red-500 shadow-xl shadow-red-950'
                : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-700'
            }`}
          >
            🥩 Dana Eti Kesim Haritası
          </button>
          <button
            onClick={() => setActiveAnimal('kuzu')}
            className={`px-8 py-3.5 rounded-xl font-bold text-sm transition flex items-center gap-2 border ${
              activeAnimal === 'kuzu'
                ? 'bg-red-600 text-white border-red-500 shadow-xl shadow-red-950'
                : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-700'
            }`}
          >
            🍖 Kuzu Eti Kesim Haritası
          </button>
        </div>

        {/* Cuts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentCuts.map((cut, idx) => (
            <div
              key={idx}
              className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-6 hover:border-red-600/50 transition-all duration-300 space-y-4 shadow-xl flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-black text-white">{cut.name}</h3>
                  <span className="px-3 py-1 bg-zinc-950 text-amber-400 border border-zinc-800 text-xs font-bold rounded-lg">
                    {cut.region}
                  </span>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed">
                  {cut.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-800/80 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-950/40 p-2.5 rounded-xl border border-emerald-900/40">
                  <Utensils className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>En İyi Pişirme: <strong className="text-white">{cut.style}</strong></span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recommended Products Banner */}
        <div className="bg-gradient-to-r from-red-950/50 via-zinc-900 to-zinc-950 border border-red-900/40 rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center lg:text-left max-w-xl">
            <span className="text-xs font-extrabold text-amber-400 uppercase tracking-widest">Özel Sipariş Hazırlığı</span>
            <h2 className="text-3xl font-black text-white">İstediğiniz Kalınlıkta Özel Kesim!</h2>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Sipariş verirken not kısmına "2 cm antrikot" veya "yağsız kıyma" belirterek usta kasaplarımıza özel kesim yaptırabilirsiniz.
            </p>
          </div>

          <button
            onClick={() => setSelectedModalProduct(PRODUCTS_DATA[0])}
            className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm rounded-xl shadow-2xl shadow-red-950 transition shrink-0 flex items-center gap-2"
          >
            <ShoppingBag className="w-5 h-5" /> Hemen Sipariş Ver
          </button>
        </div>

      </div>

      {selectedModalProduct && (
        <ProductQuickViewModal
          product={selectedModalProduct}
          onClose={() => setSelectedModalProduct(null)}
        />
      )}
    </div>
  );
}
