import React from 'react';
import { Target, Eye, Sparkles } from 'lucide-react';

export default function MissionVision() {
  return (
    <div className="bg-zinc-950 text-zinc-100 min-h-screen py-16 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        
        <div className="text-center space-y-4">
          <span className="text-xs font-bold text-red-500 tracking-widest uppercase">Gelecek Vizyonumuz</span>
          <h1 className="text-4xl md:text-5xl font-black text-white">
            Misyon & <span className="gold-gradient-text">Vizyonumuz</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl space-y-4">
            <div className="w-12 h-12 bg-red-600/10 border border-red-600/30 text-red-500 rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white">Misyonumuz</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Tüketicilerimize %100 güvenli, helal kesim ve yüksek lezzet standartlarında yerli besi et ürünlerini en hijyenik koşullarda ulaştırmak; sürdürülebilir hayvancılığı destekleyerek yerli besiciliği güçlendirmek.
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl space-y-4">
            <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-xl flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white">Vizyonumuz</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Türkiye genelinde soğuk zincir lojistiği ve dijital kasaplık konseptinde öncü, kalitesiyle parmakla gösterilen ulusal bir lezzet markası konumuna ulaşmak.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
