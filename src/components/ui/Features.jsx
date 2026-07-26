import React, { useState } from 'react';
import { ShieldCheck, Truck, Sparkles, Award, Star, ArrowRight, Flame, ChevronRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS_DATA } from '../../data/productsData';
import { useCart } from '../../context/CartContext';
import ProductQuickViewModal from './ProductQuickViewModal';

function Features() {
  const { addToCart } = useCart();
  const [selectedModalProduct, setSelectedModalProduct] = useState(null);

  const featuredProducts = PRODUCTS_DATA.slice(0, 4);

  return (
    <div className="bg-zinc-950 text-zinc-100 py-20 border-b border-zinc-900">
      
      {/* Featured Products Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-red-500 uppercase tracking-widest mb-2">
              <Flame className="w-4 h-4 fill-red-500" /> Haftanın Özel Et Seçkileri
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              En Çok Tercih Edilen <span className="gold-gradient-text">Gurme Lezzetler</span>
            </h2>
          </div>
          <Link
            to="/urunler"
            className="inline-flex items-center gap-2 text-sm font-bold text-amber-400 hover:text-amber-300 transition"
          >
            Tüm Ürün Kataloğunu Gör <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-red-600/50 transition-all duration-300 group flex flex-col justify-between shadow-xl"
            >
              <div className="relative h-52 overflow-hidden bg-zinc-950">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 bg-red-600/90 text-white text-[11px] font-bold rounded-full shadow-md">
                  {product.badge}
                </span>
                <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-zinc-950/80 backdrop-blur-sm text-amber-400 text-xs font-extrabold rounded-lg border border-zinc-800 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {product.rating}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[10px] font-extrabold text-zinc-400 tracking-wider uppercase block mb-1">
                    {product.category}
                  </span>
                  <h3 className="font-extrabold text-base text-white group-hover:text-amber-400 transition line-clamp-1">
                    {product.title}
                  </h3>
                  <p className="text-xs text-zinc-400 line-clamp-2 mt-1">
                    {product.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-zinc-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-zinc-500 block">Kg Fiyatı</span>
                    <span className="text-lg font-black text-amber-400">{product.pricePerKg} TL</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedModalProduct(product)}
                      className="px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold rounded-lg transition"
                    >
                      Detay
                    </button>
                    <button
                      onClick={() => addToCart(product, '1 kg', 1)}
                      className="px-3.5 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg shadow-lg shadow-red-950 transition flex items-center gap-1"
                    >
                      Sepete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose Us Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-red-500 tracking-widest uppercase">Yılmazlar Han-Et Standartları</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Neden Bizi Tercih Etmelisiniz?
          </h2>
          <p className="text-sm text-zinc-400">
            30 yılı aşkın tecrübemiz ve gıda hijyeninden taviz vermeyen üretim politikamızla güven inşa ediyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-zinc-900/60 border border-zinc-800/80 rounded-2xl space-y-4 hover:border-zinc-700 transition">
            <div className="w-14 h-14 bg-red-600/10 border border-red-600/30 text-red-500 rounded-2xl flex items-center justify-center">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white">%100 Helal & İslami Usul Kesim</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Tüm kesimler veteriner hekim gözetiminde, bizzat İslami kurallara uygun olarak Balıkesir tesislerimizde yapılmaktadır.
            </p>
          </div>

          <div className="p-8 bg-zinc-900/60 border border-zinc-800/80 rounded-2xl space-y-4 hover:border-zinc-700 transition">
            <div className="w-14 h-14 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-2xl flex items-center justify-center">
              <Truck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white">Bozulmaz Soğuk Zincir Lojistik</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Özel vakumlu gıda ambalajı ve buz aküleri içeren thermo-box kutularla kapınıza kadar tazeliğini koruyarak ulaşır.
            </p>
          </div>

          <div className="p-8 bg-zinc-900/60 border border-zinc-800/80 rounded-2xl space-y-4 hover:border-zinc-700 transition">
            <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-2xl flex items-center justify-center">
              <Award className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white">ISO 22000 & 9001 Kalite Onayı</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Tesislerimiz düzenli bağımsız gıda denetimlerinden başarıyla geçen uluslararası sertifikasyonlara sahiptir.
            </p>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {selectedModalProduct && (
        <ProductQuickViewModal
          product={selectedModalProduct}
          onClose={() => setSelectedModalProduct(null)}
        />
      )}
    </div>
  );
}

export default Features;
