import React, { useState } from 'react';
import { X, Star, ShoppingBag, ShieldCheck, Flame, Utensils, Award } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function ProductQuickViewModal({ product, onClose }) {
  if (!product) return null;

  const { addToCart } = useCart();
  const [selectedWeight, setSelectedWeight] = useState(product.weights[0] || '1 kg');
  const [quantity, setQuantity] = useState(1);
  const [customNote, setCustomNote] = useState('');

  const numericWeight = parseFloat(selectedWeight.replace(' kg', '').replace(' g', '')) || 1;
  const calculatedPrice = Math.round(product.pricePerKg * numericWeight * quantity);

  const handleAdd = () => {
    addToCart(product, selectedWeight, quantity, customNote);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 bg-black/85 backdrop-blur-sm transition-opacity" />

      <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl max-w-3xl w-full text-white shadow-2xl overflow-hidden z-10 flex flex-col md:flex-row">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-zinc-950/80 hover:bg-red-600 text-zinc-400 hover:text-white rounded-full transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Image Panel */}
        <div className="md:w-1/2 relative bg-zinc-950 min-h-[280px] md:min-h-[400px]">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <span className="px-3 py-1 bg-red-600/90 text-white text-xs font-bold rounded-full shadow-lg">
              {product.badge}
            </span>
            <span className="px-3 py-1 bg-zinc-900/90 text-amber-400 border border-zinc-700 text-xs font-bold rounded-full backdrop-blur-sm">
              {product.category}
            </span>
          </div>
        </div>

        {/* Product Info & Controls Panel */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex items-center text-amber-400 text-sm">
                <Star className="w-4 h-4 fill-amber-400" />
                <span className="font-bold ml-1">{product.rating}</span>
              </div>
              <span className="text-xs text-zinc-500">({product.reviewsCount} Değerlendirme)</span>
            </div>

            <h2 className="text-2xl font-bold text-white mb-2">{product.title}</h2>
            <p className="text-xs text-zinc-400 leading-relaxed mb-4">{product.description}</p>

            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold mb-4">
              <ShieldCheck className="w-4 h-4" />
              Menşei: {product.origin}
            </div>

            {/* Weights Selector */}
            <div className="space-y-2 mb-4">
              <label className="text-xs font-bold text-zinc-300 block">Porsiyon / Ağırlık Seçimi:</label>
              <div className="flex flex-wrap gap-2">
                {product.weights.map((w) => (
                  <button
                    key={w}
                    onClick={() => setSelectedWeight(w)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                      selectedWeight === w
                        ? 'bg-red-600 text-white border-red-500 shadow-md shadow-red-950'
                        : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Butcher Note */}
            <div className="space-y-1.5 mb-4">
              <label className="text-xs font-semibold text-zinc-400 block">Kasap Özel Notu:</label>
              <input
                type="text"
                placeholder="Örn: İnce kıyım, yağsız veya mühürlük kesim"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
              />
            </div>

            {/* Nutrition & Cooking tips */}
            <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 text-xs space-y-2">
              <div className="flex justify-between text-zinc-400">
                <span>🔥 Kalori: <strong className="text-white">{product.nutrition.calories}</strong></span>
                <span>🥩 Protein: <strong className="text-white">{product.nutrition.protein}</strong></span>
                <span>💧 Yağ: <strong className="text-white">{product.nutrition.fat}</strong></span>
              </div>
              <div className="text-zinc-400 flex items-center gap-1 text-[11px]">
                <Utensils className="w-3.5 h-3.5 text-amber-400" />
                Önerilen Pişirme: <span className="text-amber-300 font-semibold">{product.cookingTips.join(', ')}</span>
              </div>
            </div>
          </div>

          {/* Pricing & Add Button */}
          <div className="pt-4 border-t border-zinc-800 flex items-center justify-between gap-4">
            <div>
              <span className="text-xs text-zinc-500 block">Tutar</span>
              <span className="text-2xl font-black text-amber-400">{calculatedPrice} TL</span>
            </div>

            <button
              onClick={handleAdd}
              className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-950 transition"
            >
              <ShoppingBag className="w-4 h-4" /> Sepete Ekle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
