import React, { useState } from 'react';
import { Users, Send, CheckCircle2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function HumanResources() {
  const { showToast } = useCart();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('📄 İş başvurunuz başarıyla alındı. Teşekkür ederiz!');
  };

  return (
    <div className="bg-zinc-950 text-zinc-100 min-h-screen py-16 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        
        <div className="text-center space-y-4">
          <span className="text-xs font-bold text-amber-400 tracking-widest uppercase">Kariyer Fırsatları</span>
          <h1 className="text-4xl md:text-5xl font-black text-white">
            İnsan <span className="gold-gradient-text">Kaynakları</span>
          </h1>
          <p className="text-sm text-zinc-400">
            Yılmazlar Han-Et ailesine katılmak, ustalık tecrübenizi veya kariyerinizi büyütmek ister misiniz?
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl">
          {submitted ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto animate-bounce" />
              <h3 className="text-xl font-bold text-white">Başvurunuz Alındı</h3>
              <p className="text-xs text-zinc-400">İnsan kaynakları ekibimiz değerlendirme sonrası sizinle iletişime geçecektir.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-zinc-300 block mb-1">Ad Soyad</label>
                  <input type="text" required placeholder="Adınız Soyadınız" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500" />
                </div>
                <div>
                  <label className="font-semibold text-zinc-300 block mb-1">Telefon</label>
                  <input type="tel" required placeholder="05XX XXX XX XX" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500" />
                </div>
              </div>

              <div>
                <label className="font-semibold text-zinc-300 block mb-1">Başvurulan Pozisyon</label>
                <select className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500">
                  <option value="Usta Kasap">Usta Kasap / Şarküteri Sorumlusu</option>
                  <option value="Soğuk Depo & Lojistik">Soğuk Depo & Lojistik Elemanı</option>
                  <option value="Gıda Mühendisi">Gıda Mühendisi / Kalite Kontrol</option>
                  <option value="Müşteri Hizmetleri">Online Müşteri Temsilcisi</option>
                </select>
              </div>

              <button type="submit" className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-extrabold rounded-xl transition flex items-center justify-center gap-2">
                <Send className="w-4 h-4" /> Başvuruyu Gönder
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
