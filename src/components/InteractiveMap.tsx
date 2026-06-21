/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Phone, MessageSquare, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export default function InteractiveMap() {
  const address = "Jl. Kp. Sawah Rt 003/001, Kelurahan Jati Mulya, Kecamatan Cilodong, Kota Depok, Jawa Barat 16413";
  const contactName = "Bp. Yono";
  const phoneVal = "081398741980";
  const emailVal = "bogorbogor577@gmail.com";

  // URL encoded address for real responsive iframe
  const mapUrl = `https://maps.google.com/maps?q=Jl.%20Kp.%20Sawah%20Rt%20003/001%20Jati%20Mulya%20Cilodong%20Depok%20Jawa%20Barat&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section className="relative w-full bg-zinc-950 py-12 px-4 md:px-8 border-t border-zinc-800">
      <div className="max-w-6xl mx-auto">
        {/* Headings */}
        <div className="text-center mb-10">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-xs uppercase tracking-[0.2em] font-sans font-semibold text-orange-500 mb-2"
          >
            Lokasi Konstruksi & Kantor Kami
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
            className="text-2xl md:text-3xl font-sans font-bold text-white tracking-tight"
          >
            GOOGLE MAPS INTERAKTIF
          </motion.h2>
          <div className="w-16 h-1 bg-orange-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Map display */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl relative min-h-[350px] md:min-h-[400px]"
            id="interactive-map-frame"
          >
            <iframe
              src={mapUrl}
              width="100%"
              height="100%"
              className="absolute inset-0 w-full h-full border-0 grayscale invert opacity-80 hover:opacity-100 hover:grayscale-0 transition-all duration-700"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Kantor Jasa Renovasi Bogor"
            ></iframe>
          </motion.div>

          {/* Contact Details Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 md:p-8 flex flex-col justify-between shadow-xl"
            id="interactive-map-info"
          >
            <div>
              <div className="flex items-center gap-2 text-orange-500 font-sans font-bold text-lg mb-4 uppercase tracking-wider">
                <MapPin className="w-5 h-5" />
                <span>Kunjungi Kami</span>
              </div>
              <h3 className="text-white text-xl font-bold font-sans mb-1 uppercase tracking-tight">jasarenovasibogor</h3>
              <p className="text-zinc-400 text-sm italic font-serif mb-6">"Presisi Tinggi & Konstruksi Kokoh Bergaransi"</p>
              
              <div className="space-y-4 text-zinc-300 text-sm">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded bg-zinc-800 text-orange-500 shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-zinc-400 text-xs uppercase tracking-wider font-semibold">Alamat Kantor</p>
                    <p className="leading-relaxed mt-0.5 text-xs md:text-sm">{address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded bg-zinc-800 text-orange-500 shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-zinc-400 text-xs uppercase tracking-wider font-semibold">Hubungi Bp. Yono</p>
                    <p className="leading-relaxed mt-0.5 font-mono text-xs md:text-sm">{phoneVal}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded bg-zinc-800 text-orange-500 shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-zinc-400 text-xs uppercase tracking-wider font-semibold">Alamat Email</p>
                    <p className="leading-relaxed mt-0.5 font-mono text-xs md:text-sm">{emailVal}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-zinc-800 mt-6 grid grid-cols-2 gap-3">
              <a
                href={`https://wa.me/${phoneVal.replace(/^0/, '62')}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-green-600 hover:bg-green-500 text-white font-sans font-bold text-xs uppercase tracking-wider text-center transition-all shadow-md hover:shadow-green-900/40"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href={`tel:${phoneVal}`}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-sans font-bold text-xs uppercase tracking-wider text-center border border-zinc-700 transition-all"
              >
                <Phone className="w-4 h-4" />
                Telepon
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
