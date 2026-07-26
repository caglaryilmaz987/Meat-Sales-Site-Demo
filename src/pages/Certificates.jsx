import React, { useState } from 'react';
import { CERTIFICATES_DATA } from '../data/productsData';
import { Award, ShieldCheck, FileCheck, CheckCircle2, Download, Eye, Sparkles } from 'lucide-react';

function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <div className="bg-zinc-950 text-zinc-100 min-h-screen py-16 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-950/80 border border-emerald-800/50 rounded-full text-xs font-bold text-emerald-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Uluslararası Kalite & Güvenlik
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white">
            Sertifikalarımız & <span className="gold-gradient-text">Kalite Onayları</span>
          </h1>
          <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
            Han-Et tesisleri, ISO 22000 gıda güvenliği ve TSE Helal Gıda standartlarına tam uygunlukla bağımsız kuruluşlarca düzenli olarak denetlenmektedir.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CERTIFICATES_DATA.map((cert) => (
            <div
              key={cert.id}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 space-y-6 hover:border-emerald-500/50 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl flex items-center justify-center">
                    <FileCheck className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 bg-zinc-950 text-amber-400 border border-zinc-800 text-xs font-mono font-bold rounded-lg">
                    {cert.code}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{cert.title}</h3>
                  <p className="text-xs text-amber-500 font-semibold">{cert.issuer} • {cert.date}</p>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed">
                  {cert.description}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Onaylı Belge
                </span>

                <button
                  onClick={() => setSelectedCert(cert)}
                  className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-2"
                >
                  <Eye className="w-4 h-4 text-amber-400" /> Belgeyi İncele
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Certificate Modal */}
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div onClick={() => setSelectedCert(null)} className="fixed inset-0 bg-black/85 backdrop-blur-sm" />
            
            <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-8 max-w-lg w-full text-white z-10 shadow-2xl space-y-6">
              <div className="text-center space-y-3">
                <Award className="w-16 h-16 text-amber-400 mx-auto animate-pulse" />
                <h3 className="text-2xl font-black">{selectedCert.title}</h3>
                <p className="text-xs text-zinc-400 font-mono">Lisans No: {selectedCert.code}</p>
              </div>

              <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800 space-y-2 text-xs text-zinc-300">
                <p><strong>Düzenleyen Kurum:</strong> {selectedCert.issuer}</p>
                <p><strong>Geçerlilik Süresi:</strong> {selectedCert.date}</p>
                <p><strong>Kapsam:</strong> {selectedCert.description}</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedCert(null)}
                  className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-xl text-xs"
                >
                  Kapat
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Certificates;