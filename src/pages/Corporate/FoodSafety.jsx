import React from 'react';
import { ShieldCheck, Thermometer, CheckCircle2, Activity } from 'lucide-react';

export default function FoodSafety() {
  return (
    <div className="bg-zinc-950 text-zinc-100 min-h-screen py-16 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        
        <div className="text-center space-y-4">
          <span className="text-xs font-bold text-emerald-400 tracking-widest uppercase">Sıfır Tolerans Hijyen</span>
          <h1 className="text-4xl md:text-5xl font-black text-white">
            Gıda Güvenliği & <span className="gold-gradient-text">Hijyen Politikamız</span>
          </h1>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl space-y-6">
          <div className="flex items-center gap-3 border-b border-zinc-800 pb-4">
            <ShieldCheck className="w-8 h-8 text-emerald-400" />
            <h3 className="text-xl font-bold text-white">Çiftlikten Sofraya Denetim Zinciri</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-zinc-300">
            <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800 space-y-2">
              <h4 className="font-extrabold text-amber-400">🌡️ Kesintisiz +2°C / +4°C Soğuk Depolama</h4>
              <p>Etlerimizin lezzet ve besin değerini koruması için kesim anından ambalajlanmaya kadar tüm sıcaklık değerleri dijital sensörlerle anlık izlenir.</p>
            </div>

            <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800 space-y-2">
              <h4 className="font-extrabold text-emerald-400">🔬 Mikrobiyolojik Laboratuvar Testleri</h4>
              <p>Her parti üründen alınan numuneler tesis bünyesindeki laboratuvarlarda analiz edilerek gıda güvenliği onayından geçer.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
