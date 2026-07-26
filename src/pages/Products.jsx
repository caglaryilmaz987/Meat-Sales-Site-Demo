import React, { useState } from 'react';
import { PRODUCTS_DATA } from '../data/productsData';
import { useCart } from '../context/CartContext';
import ProductQuickViewModal from '../components/ui/ProductQuickViewModal';
import { Search, Star, ShoppingBag, Filter, Sparkles, Eye } from 'lucide-react';

function Products() {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModalProduct, setSelectedModalProduct] = useState(null);

  const categories = ['Tümü', 'Dana Eti', 'Kuzu Eti', 'Şarküteri & İşlenmiş', 'Özel Kesim Steak', 'Sakatat & Yan Ürünler'];

  const filteredProducts = PRODUCTS_DATA.filter((product) => {
    const matchesCategory = selectedCategory === 'Tümü' || product.category === selectedCategory;
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-zinc-950 text-zinc-100 min-h-screen py-16 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Page Title & Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-950/80 border border-red-800/50 rounded-full text-xs font-bold text-red-400">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Taze & Hijyenik Gurme Et Ürünleri
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white">
            Gurme Et <span className="gold-gradient-text">Kataloğumuz</span>
          </h1>
          <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
            %100 yerli besi, İslami usullere uygun kesilmiş ve soğuk zincir bozulmadan paketlenmiş taze ürün yelpazemiz.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 bg-zinc-900/80 p-4 rounded-2xl border border-zinc-800 shadow-xl">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition border ${
                  selectedCategory === cat
                    ? 'bg-red-600 text-white border-red-500 shadow-lg shadow-red-950'
                    : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:border-zinc-700 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Ürün adı ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-red-500"
            />
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center space-y-4">
            <p className="text-zinc-400 text-lg">Aramanıza uygun ürün bulunamadı.</p>
            <button
              onClick={() => { setSelectedCategory('Tümü'); setSearchQuery(''); }}
              className="px-6 py-2.5 bg-red-600 text-white rounded-xl text-xs font-bold"
            >
              Filtreleri Temizle
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-red-600/50 transition-all duration-300 group flex flex-col justify-between shadow-xl"
              >
                {/* Image Section */}
                <div className="relative h-60 overflow-hidden bg-zinc-950">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                    <span className="px-3 py-1 bg-red-600/90 text-white text-[11px] font-bold rounded-full shadow-md">
                      {product.badge}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-zinc-950/80 backdrop-blur-sm text-amber-400 text-xs font-extrabold rounded-lg border border-zinc-800 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    {product.rating}
                  </div>
                </div>

                {/* Info Section */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[10px] font-extrabold text-amber-500 uppercase tracking-widest block mb-1">
                      {product.category}
                    </span>
                    <h3 className="font-extrabold text-lg text-white group-hover:text-amber-400 transition">
                      {product.title}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-2 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-zinc-500 block font-semibold">1 Kg Fiyatı</span>
                      <span className="text-xl font-black text-amber-400">{product.pricePerKg} TL</span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedModalProduct(product)}
                        className="px-3 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold rounded-xl transition flex items-center gap-1"
                        title="Hızlı İncele"
                      >
                        <Eye className="w-4 h-4" /> Detay
                      </button>
                      
                      <button
                        onClick={() => addToCart(product, '1 kg', 1)}
                        className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-red-950 transition flex items-center gap-1.5"
                      >
                        <ShoppingBag className="w-4 h-4" /> Sepete Ekle
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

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

export default Products;
