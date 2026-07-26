import React from 'react';
import { Award, ShieldCheck, Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import heroImg from '../../assets/images/hero.jpg';

export default function About() {
  return (
    <div className="bg-zinc-950 text-zinc-100 min-h-screen py-16 px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        
        <div className="text-center space-y-4">
          <span className="text-xs font-bold text-amber-500 tracking-widest uppercase">1994'ten Günümüze</span>
          <h1 className="text-4xl md:text-5xl font-black text-white">
            Yılmazlar Han-Et <span className="gold-gradient-text">Hikayemiz</span>
          </h1>
          <p className="text-zinc-400 text-sm max-w-2xl mx-auto leading-relaxed">
            Geleneksel kasaplık tecrübesini modern hijyen teknolojileri ile buluşturan Balıkesir çıkışlı lezzet markası.
          </p>
        </div>

        <div className="relative rounded-3xl overflow-hidden h-80 border border-zinc-800 shadow-2xl">
          <img src={heroImg} alt="Han-Et Tesisleri" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap justify-between items-center gap-4">
            <span className="text-xs font-extrabold text-white bg-red-600/90 px-4 py-2 rounded-xl backdrop-blur-md">
              BalıkesirEn En Entegre Et Üretim Tesisi
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-zinc-300 leading-relaxed">
          <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" /> Köklü Lezzet Mirası
            </h3>
            <p>
              1994 yılında Balıkesir’de küçük bir kasap dükkanı olarak kurulan Yılmazlar Han-Et, bugün Türkiye’nin önde gelen otel, restoran ve gurme sofralarına güvenilir et sağlayan lider markalardan biri haline gelmiştir.
            </p>
            <p>
              Tüm hayvanlarımız Balıkesir, Bandırma ve Trakya’nın bakir meralarında serbest otlayan yerli besi hayvanlarından özenle seçilmektedir.
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" /> Hijyen & Soğuk Zincir
            </h3>
            <p>
              Entegre tesislerimizde AB standartlarında, veteriner hekim denetiminde ve kesintisiz iklimlendirme altında işleme yapılmaktadır.
            </p>
            <p>
              Online siparişlerinizde etin tazeliğini ilk anki gibi koruyan özel termo ambalajlar ve buz jel paketleri kullanılmaktadır.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
