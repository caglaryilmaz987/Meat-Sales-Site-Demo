import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { useCart } from '../context/CartContext';

function Contact() {
  const { showToast } = useCart();
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('✉️ Mesajınız başarıyla iletildi! En kısa sürede dönüş yapacağız.');
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <div className="bg-zinc-950 text-zinc-100 min-h-screen py-16 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold text-red-500 tracking-widest uppercase">7/24 Kesintisiz Destek</span>
          <h1 className="text-4xl md:text-5xl font-black text-white">
            Bizimle <span className="gold-gradient-text">İletişime Geçin</span>
          </h1>
          <p className="text-sm md:text-base text-zinc-400">
            Perakende siparişleriniz, toptan et tedariği veya şube bilgileri için bize dilediğiniz zaman ulaşabilirsiniz.
          </p>
        </div>

        {/* Info Grid & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Details Card */}
          <div className="space-y-6 lg:col-span-1">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6 shadow-xl">
              <h3 className="text-xl font-bold text-white border-b border-zinc-800 pb-4">İletişim Bilgilerimiz</h3>
              
              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-red-600/10 text-red-500 rounded-xl border border-red-600/20 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-white">Merkez Mağaza & Tesis</h4>
                    <p className="text-zinc-400 mt-0.5">Atatürk Cad. Kasaplar Çarşısı No:42, Balıkesir / Türkiye</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-white">Telefon & WhatsApp</h4>
                    <p className="text-zinc-400 mt-0.5">444 0 HAN (426) / +90 544 000 00 00</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-white">E-Posta</h4>
                    <p className="text-zinc-400 mt-0.5">siparis@han-et.com.tr / bilgi@han-et.com.tr</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-white">Çalışma Saatleri</h4>
                    <p className="text-zinc-400 mt-0.5">Pazartesi - Cumartesi: 07:30 - 20:30</p>
                    <p className="text-zinc-400">Pazar: 09:00 - 18:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 lg:col-span-2 shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-6">Bize Mesaj Gönderin</h3>

            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto animate-bounce" />
                <h4 className="text-xl font-bold text-white">Mesajınız Alındı!</h4>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                  Müşteri temsilcilerimiz en kısa sürede telefon veya e-posta yoluyla sizinle iletişime geçecektir.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">Adınız Soyadınız *</label>
                    <input
                      type="text"
                      required
                      placeholder="Örn: Ahmet Yılmaz"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 text-xs text-white rounded-xl px-4 py-3 focus:outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">Telefon Numarası *</label>
                    <input
                      type="tel"
                      required
                      placeholder="05XX XXX XX XX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 text-xs text-white rounded-xl px-4 py-3 focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">E-Posta Adresi</label>
                    <input
                      type="email"
                      placeholder="ahmet@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 text-xs text-white rounded-xl px-4 py-3 focus:outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">Konu</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 text-xs text-white rounded-xl px-4 py-3 focus:outline-none focus:border-red-500"
                    >
                      <option value="">Konu Seçin</option>
                      <option value="Online Sipariş">Online Sipariş Takibi</option>
                      <option value="Toptan Satış">Toptan Et Tedariği</option>
                      <option value="Öneri / Şikayet">Görüş & Öneri</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">Mesajınız *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Sipariş detayı veya iletmek istediğiniz notlar..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-800 text-xs text-white rounded-xl px-4 py-3 focus:outline-none focus:border-red-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-red-950 transition"
                >
                  <Send className="w-4 h-4" /> Mesajı Gönder
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}

export default Contact;
