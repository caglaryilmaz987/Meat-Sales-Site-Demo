import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, Truck, CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, totalPrice, clearCart, showToast } = useCart();
  const [deliveryDate, setDeliveryDate] = useState('');
  const [orderNote, setOrderNote] = useState('');
  const [orderCompleted, setOrderCompleted] = useState(false);

  if (!isCartOpen) return null;

  const FREE_SHIPPING_THRESHOLD = 1000;
  const shippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - totalPrice);
  const shippingPercent = Math.min(100, (totalPrice / FREE_SHIPPING_THRESHOLD) * 100);

  const handleWhatsAppOrder = () => {
    if (cart.length === 0) return;
    
    let text = `🥩 *YILMAZLAR HAN-ET ONLINE SİPARİŞİ*\n\n`;
    cart.forEach((item, index) => {
      text += `${index + 1}. *${item.title}*\n   Ağırlık: ${item.selectedWeight} | Adet: ${item.quantity} | Tutar: ${item.price * item.quantity} TL\n`;
      if (item.note) text += `   📝 Not: ${item.note}\n`;
    });
    
    text += `\n💰 *TOPLAM TUTAR:* ${totalPrice} TL\n`;
    if (deliveryDate) text += `📅 *Teslimat Tarihi:* ${deliveryDate}\n`;
    if (orderNote) text += `💬 *Sipariş Notu:* ${orderNote}\n`;
    text += `\nAdres ve ödeme detayı için tarafınızdan onay bekliyorum.`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/905440000000?text=${encodedText}`, '_blank');
    setOrderCompleted(true);
  };

  const handleCheckoutSimulation = () => {
    setOrderCompleted(true);
    showToast('🎉 Siparişiniz başarıyla alındı! Teşekkür ederiz.');
    setTimeout(() => {
      clearCart();
      setOrderCompleted(false);
      setIsCartOpen(false);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Overlay Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-zinc-950 border-l border-zinc-800 text-zinc-100 flex flex-col shadow-2xl">
          
          {/* Header */}
          <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/60">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-600/20 text-red-500 rounded-lg border border-red-600/30">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Alışveriş Sepetim</h2>
                <p className="text-xs text-zinc-400">{cart.length} çeşit ürün</p>
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="bg-zinc-900/90 px-6 py-3 border-b border-zinc-800">
            <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
              <span className="flex items-center gap-1 text-amber-400">
                <Truck className="w-3.5 h-3.5" /> Soğuk Zincir Kargo
              </span>
              <span>
                {shippingRemaining === 0 ? (
                  <strong className="text-emerald-400">Kargo Bedava! 🎉</strong>
                ) : (
                  <span><strong className="text-amber-400">{shippingRemaining} TL</strong> kaldı</span>
                )}
              </span>
            </div>
            <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-red-600 to-amber-500 h-full transition-all duration-500"
                style={{ width: `${shippingPercent}%` }}
              />
            </div>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {orderCompleted ? (
              <div className="py-16 text-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
                <h3 className="text-xl font-bold text-white">Sipariş Oluşturuldu!</h3>
                <p className="text-sm text-zinc-400 max-w-xs mx-auto">
                  Kasap ustalarımız siparişinizi hazırlamaya başladı. WhatsApp yönlendirmesini takip edin.
                </p>
              </div>
            ) : cart.length === 0 ? (
              <div className="py-20 text-center space-y-4">
                <div className="w-16 h-16 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center mx-auto text-zinc-600">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold text-zinc-300">Sepetiniz boş</h3>
                <p className="text-xs text-zinc-500 max-w-xs mx-auto">
                  Gurme et ürünlerimizi inceleyip sepetinize ekleyebilirsiniz.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-semibold transition"
                >
                  Ürünlere Göz At
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.cartKey}
                  className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-xl flex gap-4 hover:border-zinc-700 transition"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded-lg border border-zinc-800"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-sm text-white truncate">{item.title}</h4>
                      <button
                        onClick={() => removeFromCart(item.cartKey)}
                        className="text-zinc-500 hover:text-red-400 transition p-1"
                        title="Sil"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-amber-500 font-semibold mt-0.5">
                      Porsiyon: {item.selectedWeight}
                    </p>

                    {item.note && (
                      <p className="text-[11px] text-zinc-400 italic mt-1 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
                        "{item.note}"
                      </p>
                    )}

                    <div className="flex justify-between items-center mt-3">
                      <div className="flex items-center border border-zinc-800 rounded-lg bg-zinc-950">
                        <button
                          onClick={() => updateQuantity(item.cartKey, -1)}
                          className="px-2 py-1 text-zinc-400 hover:text-white"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold text-white">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.cartKey, 1)}
                          className="px-2 py-1 text-zinc-400 hover:text-white"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-extrabold text-sm text-white">
                        {item.price * item.quantity} TL
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}

            {cart.length > 0 && (
              <div className="space-y-3 pt-3 border-t border-zinc-800">
                <div>
                  <label className="text-xs font-semibold text-zinc-400 block mb-1">
                    📅 İstenen Teslimat Tarihi:
                  </label>
                  <input
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 text-xs text-white rounded-lg px-3 py-2 focus:outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-400 block mb-1">
                    💬 Kasap Özel Notu (İsteğe Bağlı):
                  </label>
                  <input
                    type="text"
                    placeholder="Örn: Yağsız olsun, ince dilimlensin..."
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 text-xs text-white rounded-lg px-3 py-2 focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Footer Checkout CTA */}
          {cart.length > 0 && !orderCompleted && (
            <div className="p-6 border-t border-zinc-800 bg-zinc-900/80 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-zinc-400">Toplam Tutar:</span>
                <span className="text-2xl font-black text-amber-400">{totalPrice} TL</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleWhatsAppOrder}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition shadow-lg shadow-emerald-950/40"
                >
                  <MessageSquare className="w-4 h-4" /> WhatsApp Sipariş
                </button>
                
                <button
                  onClick={handleCheckoutSimulation}
                  className="w-full py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition shadow-lg shadow-red-950/40"
                >
                  Siparişi Onayla <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
