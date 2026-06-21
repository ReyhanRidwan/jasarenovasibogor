/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Landmark, Calculator, Info, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function CostCalculator() {
  const [luas, setLuas] = useState(100);
  const [lantai, setLantai] = useState(1);
  const [kualitas, setKualitas] = useState<'standar' | 'medium' | 'premium'>('medium');

  // Pricing constants per m2 in Rupiah
  const prices = {
    standar: 3800000,
    medium: 5200000,
    premium: 7500000
  };

  const currentPricePerM2 = prices[kualitas];
  
  // Floor overhead factor (sturdier pillars, slabs, work safety for 2-3 floors)
  const floorFactor = lantai === 1 ? 1.0 : lantai === 2 ? 1.08 : 1.15;

  const totalCost = currentPricePerM2 * luas * floorFactor;

  // Cost splits representation for visual gauge/breakdown
  const splits = {
    strukturDanDinding: totalCost * 0.45,
    finishingDanAtap: totalCost * 0.35,
    kelistrikanDanPlambing: totalCost * 0.12,
    arsitekDanManajemen: totalCost * 0.08,
  };

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
      <div className="bg-gradient-to-r from-orange-600 to-orange-700 py-6 px-6 md:px-8 border-b border-orange-500 flex items-center gap-3">
        <Calculator className="w-6 h-6 text-white animate-pulse" />
        <div>
          <h3 className="font-sans font-bold text-white uppercase tracking-wider text-sm md:text-base">Kalkulator Biaya Bangun Rumah</h3>
          <p className="text-orange-100 text-xs mt-0.5">Simulasi taksiran kasaran Rencana Anggaran Biaya (RAB)</p>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* Left column: input factors */}
        <div className="space-y-6 flex flex-col justify-between">
          <div className="space-y-6">
            {/* Loker Luas input */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-zinc-300 font-sans font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                  Luas Bangunan Aktual
                </label>
                <div className="text-sm font-mono text-orange-500 font-bold bg-orange-950/40 px-2 py-0.5 rounded border border-orange-900/40">
                  {luas} M²
                </div>
              </div>
              <input
                type="range"
                min="36"
                max="500"
                value={luas}
                onChange={(e) => setLuas(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-orange-600 focus:outline-none"
              />
              <div className="flex justify-between text-[10px] text-zinc-500 font-mono mt-1">
                <span>Min: 36 M²</span>
                <span>Tipe standard</span>
                <span>Max: 500 M²</span>
              </div>
            </div>

            {/* Jumlah lantai */}
            <div>
              <label className="text-zinc-300 font-sans font-bold text-xs uppercase tracking-wider block mb-3 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                Jumlah Lantai Bangunan
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[1, 2, 3].map((num) => (
                  <button
                    key={num}
                    onClick={() => setLantai(num)}
                    className={`py-3 px-4 rounded-xl border font-sans font-extrabold text-sm transition-all text-center flex flex-col items-center gap-1 ${
                      lantai === num
                        ? 'bg-orange-600 text-white border-orange-500 shadow-md shadow-orange-900/30 font-black'
                        : 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-800/80 hover:text-white'
                    }`}
                  >
                    <span className="text-xs tracking-wider uppercase">Lantai</span>
                    <span className="text-lg font-mono">{num}</span>
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-zinc-500 mt-2 italic">
                *Pekerjaan dak beton lantai multiple dan struktur kolom vertikal kokoh bertambah seiring jumlah lantai.
              </p>
            </div>

            {/* Kualitas Material */}
            <div>
              <label className="text-zinc-300 font-sans font-bold text-xs uppercase tracking-wider block mb-3 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                Spesifikasi & Kualitas Material
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {(['standar', 'medium', 'premium'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setKualitas(lvl)}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all ${
                      kualitas === lvl
                        ? 'bg-orange-950/30 border-orange-500 shadow-sm text-white'
                        : 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-800/70'
                    }`}
                  >
                    <span className="font-sans font-bold text-xs uppercase tracking-wider text-orange-500 block mb-1">
                      {lvl === 'standar' ? 'Ekonomis' : lvl === 'medium' ? 'Premium SNI' : 'Lux / Mewah'}
                    </span>
                    <span className="text-[10px] text-zinc-400 leading-relaxed block">
                      {lvl === 'standar' && 'Semen Tiga Roda, Kayu Lokal, Cat Standard, Keramik 40x40'}
                      {lvl === 'medium' && 'Granit 60x60, Cat Jotun/Dulux, Genteng Beton, Kayu Kamper'}
                      {lvl === 'premium' && 'Marmer Alam, Keramik Impor, Kusen Alumunium YKK, Sanitasi Toto'}
                    </span>
                    <span className="font-mono text-xs font-bold mt-2 text-zinc-300 block">
                      ~ {formatRupiah(prices[lvl])}/m²
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-orange-950/20 border border-orange-900/40 text-xs text-orange-300/90 leading-relaxed flex items-start gap-2.5 mt-4">
            <Info className="w-5 h-5 shrink-0 text-orange-500 mt-0.5" />
            <p>
              Kalkulator ini merupakan estimasi terintegrasi rancangan kasar (RAB kasar) berdasarkan riwayat harga pasar bahan baku konstruksi di Bogor/Depok 2026. Nilai final mengacu pada gambar rencana sipil resmi pasca survei lokasi.
            </p>
          </div>
        </div>

        {/* Right column: results display */}
        <div className="rounded-xl bg-zinc-950 p-6 border border-zinc-800 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="border-b border-zinc-800 pb-4">
              <h4 className="text-zinc-500 font-sans font-bold text-xxs uppercase tracking-widest mb-1.5">Hasil Simulasi Taksiran Biaya</h4>
              <p className="text-orange-500 text-3xl font-mono font-black tracking-tight tracking-wider">
                {formatRupiah(totalCost)}
              </p>
              <div className="flex justify-between text-xs text-zinc-400 mt-2 font-sans">
                <span>Estimasi Biaya / m² terhitung:</span>
                <span className="font-mono text-zinc-300">{formatRupiah(currentPricePerM2 * floorFactor)} / m²</span>
              </div>
            </div>

            {/* Breakdown item elements */}
            <div className="space-y-4">
              <h5 className="text-zinc-400 font-sans font-bold text-xxs uppercase tracking-widest">Alokasi Anggaran Kerja</h5>
              
              <div className="space-y-3">
                {/* 1 */}
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-zinc-300 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-orange-600 block"></span>
                      Struktur Fondasi, Balok, & Dinding (45%)
                    </span>
                    <span className="font-mono text-zinc-400">{formatRupiah(splits.strukturDanDinding)}</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-600 w-[45%]" />
                  </div>
                </div>

                {/* 2 */}
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-zinc-300 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-yellow-600 block"></span>
                      Atap Baja Ringan & Finishing Cat/Lantai (35%)
                    </span>
                    <span className="font-mono text-zinc-400">{formatRupiah(splits.finishingDanAtap)}</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-yellow-600 w-[35%]" />
                  </div>
                </div>

                {/* 3 */}
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-zinc-300 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-cyan-600 block"></span>
                      Mekanikal, Elektrikal & Plambing (12%)
                    </span>
                    <span className="font-mono text-zinc-400">{formatRupiah(splits.kelistrikanDanPlambing)}</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-600 w-[12%]" />
                  </div>
                </div>

                {/* 4 */}
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-zinc-300 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-600 block"></span>
                      Desain Arsitektur & Manajemen Kerja (8%)
                    </span>
                    <span className="font-mono text-zinc-400">{formatRupiah(splits.arsitekDanManajemen)}</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-600 w-[8%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-800 mt-6 flex flex-col sm:flex-row gap-3">
            <div className="flex-1 text-zinc-400 text-[11px] leading-snug flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
              <span>Sudah Termasuk Tenaga Kerja Tukang Ahli bergaransi tertulis!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
