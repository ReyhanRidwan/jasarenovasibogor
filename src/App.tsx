/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Menu,
  X,
  HardHat,
  Home as HomeIcon,
  BrickWall,
  PencilRuler,
  ChevronRight,
  ChevronDown,
  Star,
  Quote,
  Target,
  Award,
  Users,
  Compass,
  ArrowUpRight,
  Clock,
  User,
  Calendar,
  Sparkles,
  CheckCircle,
  HelpCircle
} from 'lucide-react';

// Data & Components
import { IMAGES } from './constants/images';
import {
  SERVICES_DATA,
  TESTIMONIALS_DATA,
  FAQS_DATA,
  ARTICLES_DATA,
  VISION_MISSION
} from './data';

import OptimizedImage from './components/OptimizedImage';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import ProjectGalleryCarousel from './components/ProjectGalleryCarousel';
import CostCalculator from './components/CostCalculator';
import InteractiveMap from './components/InteractiveMap';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // States for Accordions (FAQ)
  const [faqExpanded, setFaqExpanded] = useState<number | null>(FAQS_DATA[0]?.id || null);

  // Active category filter for FAQ Tab
  const [faqCategory, setFaqCategory] = useState<'semua' | 'layanan' | 'biaya' | 'waktu'>('semua');

  // Contact Form states
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactSubject, setContactSubject] = useState('Renovasi Rumah');
  const [contactMessage, setContactMessage] = useState('');
  const [isContactSubmitted, setIsContactSubmitted] = useState(false);

  // Hero Slider State (Fade)
  const [heroIndex, setHeroIndex] = useState(0);

  // Modal Article State
  const [selectedArticle, setSelectedArticle] = useState<typeof ARTICLES_DATA[0] | null>(null);

  // General company constants
  const companyPhone = "081398741980";
  const companyEmail = "bogorbogor577@gmail.com";
  const companyAddress = "Jl. Kp. Sawah Rt 003/001, Kelurahan Jati Mulya, Kecamatan Cilodong, Kota Depok, Jawa Barat 16413";

  // Cycle Home Hero Images every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % IMAGES.hero.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleTabChange = (tabName: string) => {
    setActiveTab(tabName);
    setIsMobileMenuOpen(false);
  };

  const toggleFaq = (id: number) => {
    setFaqExpanded((prev) => (prev === id ? null : id));
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactPhone) return;
    setIsContactSubmitted(true);
    // WhatsApp prefilled API link construction
    setTimeout(() => {
      const waText = `Halo jasarenovasibogor%2C%20saya%20${encodeURIComponent(contactName)}.%0Amembutuhkan%20jasa%20*${encodeURIComponent(contactSubject)}*.%0APesan%3A%20${encodeURIComponent(contactMessage)}.%0AMohon%20hubungi%20kembali.%20Trims!`;
      window.open(`https://wa.me/6281398741980?text=${waText}`, '_blank');
      // Reset form
      setContactName('');
      setContactPhone('');
      setContactMessage('');
    }, 1500);
  };

  // Icon switcher helper for lucide icons
  const getIcon = (name: string, className = "w-6 h-6") => {
    switch (name) {
      case 'Home': return <HomeIcon className={className} />;
      case 'BrickWall': return <BrickWall className={className} />;
      case 'PencilRuler': return <PencilRuler className={className} />;
      case 'HardHat': return <HardHat className={className} />;
      default: return <HardHat className={className} />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans overflow-x-hidden selection:bg-orange-600 selection:text-white">
      {/* 1. SCROLL TO TOP TRANSITION COMPONENT */}
      <ScrollToTop currentPage={activeTab} />

      {/* 2. HEADER NAVIGATION BAR */}
      <header className="sticky top-0 z-40 w-full border-b border-zinc-900 bg-zinc-950/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          
          {/* Logo & Brand ID */}
          <button
            onClick={() => handleTabChange('Home')}
            className="flex items-center gap-2 group text-left focus:outline-none"
            id="nav-logo"
          >
            <div className="p-2.5 rounded-lg bg-orange-600 text-white shadow-lg shadow-orange-950/30 group-hover:bg-orange-500 transition-colors">
              <HardHat className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <span className="font-display font-black text-lg md:text-xl text-white tracking-tighter uppercase block">
                JASA<span className="text-orange-500">RENOVASI</span>BOGOR
              </span>
              <span className="text-[9px] font-mono tracking-widest text-zinc-500 block -mt-1 uppercase">
                KOKOH • PRESISI • BERGARANSI
              </span>
            </div>
          </button>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {['Home', 'Projects', 'Services', 'About Us', 'FAQ', 'Contact'].map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                id={`nav-link-${tab.toLowerCase().replace(/\s+/g, '-')}`}
                className={`px-4 py-2 text-xs uppercase tracking-wider font-display font-medium rounded-lg transition-all ${
                  activeTab === tab
                    ? 'text-orange-500 font-bold bg-orange-950/20'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>

          {/* Call to Action Call Number Indicator */}
          <div className="hidden xl:flex items-center gap-4 border-l border-zinc-900 pl-4">
            <a
              href={`https://wa.me/6281398741980`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-emerald-500 group text-xs font-mono font-bold hover:scale-103 transition-transform"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="text-zinc-400 font-sans font-semibold">Bp. Yono:</span>
              <span>081398741980</span>
            </a>
          </div>

          {/* Mobile hamburger toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-zinc-400 hover:text-white focus:outline-none"
            aria-label="Toggle Menu"
            id="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Slide-in Navigation Layer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden w-full bg-zinc-950 border-t border-zinc-900 overflow-hidden"
              id="mobile-navigation-drawer"
            >
              <div className="px-6 py-4 flex flex-col gap-2">
                {['Home', 'Projects', 'Services', 'About Us', 'FAQ', 'Contact'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => handleTabChange(tab)}
                    className={`w-full py-3 px-4 rounded-xl text-left text-xs uppercase tracking-wider font-display font-semibold transition-all ${
                      activeTab === tab
                        ? 'bg-orange-600 text-white'
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
                
                {/* Mobile contact strip */}
                <div className="border-t border-zinc-900 pt-4 mt-2 flex flex-col gap-3">
                  <div className="flex items-center gap-3 text-zinc-400 text-xs">
                    <Phone className="w-4 h-4 text-orange-500" />
                    <span>Bp. Yono: 081398741980</span>
                  </div>
                  <div className="flex items-center gap-3 text-zinc-400 text-xs">
                    <Mail className="w-4 h-4 text-orange-500" />
                    <span>bogorbogor577@gmail.com</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 3. CORE ROUTING MAIN CONTAINER */}
      <main className="min-h-[70vh]">
        
        {/* ==================== SCREEN: HOME ==================== */}
        {activeTab === 'Home' && (
          <div id="home-view" className="space-y-16 md:space-y-24 pb-12">
            
            {/* HERO SECTION: Autoplay Fade Carousel */}
            <section className="relative w-full h-[65vh] md:h-[80vh] flex items-center justify-center overflow-hidden bg-zinc-950">
              {/* Background Image Slide with Fade */}
              <div className="absolute inset-0 z-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={heroIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: 'easeInOut' }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <OptimizedImage
                      src={IMAGES.hero[heroIndex]}
                      alt={`Proyek Konstruksi Jasa Renovasi Bogor slide ${heroIndex + 1}`}
                      aspectClass="aspect-full"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                {/* Black Overlay representing bg-zinc-950/70 */}
                <div className="absolute inset-0 bg-zinc-950/75 backdrop-brightness-[0.80]" />
              </div>

              {/* Text Layout (Rapi & Center) */}
              <div className="relative z-10 max-w-4xl mx-auto px-4 text-center flex flex-col items-center gap-6">
                
                {/* Badge Atas */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                  className="py-1 px-3.5 rounded-full bg-zinc-900/80 backdrop-blur-md border border-zinc-700/60 shadow-lg text-[9px] md:text-xxs font-display font-extrabold tracking-[0.25em] text-orange-500 uppercase"
                >
                  KOKOH, PRESISI, DAN DIBANGUN UNTUK GENERASI.
                </motion.div>

                {/* Judul Utama */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-xl md:text-3xl lg:text-4xl font-display font-black text-white leading-tight tracking-tight uppercase"
                >
                  “Wujudkan Rumah Impian Anda dari Nol Hingga Sempurna.”
                </motion.h1>

                {/* Sub-deskripsi */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-zinc-400 text-xs md:text-sm italic max-w-2xl leading-relaxed"
                >
                  “Kami percaya struktur yang kuat berawal dari perencanaan yang matang. Dari bangun baru hingga renovasi total, kami hadir memastikan setiap sudut hunian Anda kokoh, fungsional, dan bernilai tinggi.”
                </motion.p>

                {/* Tombol CTA (Capsule Oval) & WA info link */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="flex flex-col sm:flex-row items-center gap-4 mt-3"
                >
                  <button
                    onClick={() => handleTabChange('Contact')}
                    className="py-3 px-8 rounded-full border border-white text-white font-display font-bold text-xs uppercase tracking-widest bg-transparent hover:border-orange-500 hover:text-orange-500 transition-all shadow-md active:scale-95"
                    id="btn-hero-consult"
                  >
                    Mulai Konsultasi Proyek →
                  </button>
                </motion.div>
              </div>

              {/* Bottom decorative bar */}
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-zinc-950 to-transparent z-10" />
            </section>

            {/* SERVICES PREVIEW HIGHLIGHT: Grid 4 Kolom */}
            <section className="max-w-7xl mx-auto px-4 md:px-8">
              <div className="text-center mb-12">
                <p className="text-xs uppercase tracking-widest font-mono text-orange-500 mb-1">Keahlian Sipil & Desain</p>
                <h2 className="text-3xl font-display font-extrabold tracking-tight uppercase text-white">Layanan Utama Kami</h2>
                <div className="w-12 h-1 bg-orange-600 mx-auto mt-4 rounded-full" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {SERVICES_DATA.map((service, index) => (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ y: -6 }}
                    className="group rounded-2xl bg-zinc-900 border border-zinc-800 p-6 flex flex-col justify-between shadow-xl cursor-pointer"
                    onClick={() => handleTabChange('Services')}
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-orange-600/15 border border-orange-500/20 text-orange-500 flex items-center justify-center mb-5 group-hover:bg-orange-600 group-hover:text-white transition-all">
                        {getIcon(service.iconName, "w-6 h-6 stroke-[2]")}
                      </div>

                      <h3 className="font-display font-bold text-lg text-white mb-2 tracking-tight group-hover:text-orange-500 transition-colors uppercase">
                        {service.title}
                      </h3>

                      <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3">
                        {service.desc}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-zinc-800/40 mt-4 flex items-center justify-between text-zinc-500 group-hover:text-orange-500 transition-all font-sans font-bold text-[10px] uppercase tracking-wider">
                      <span>Detail Layanan</span>
                      <ChevronRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* PROJECT SHORTCUT: Slider Before After & Link */}
            <section className="bg-zinc-900/40 py-16 border-y border-zinc-900">
              <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
                  
                  {/* Left Column: Link "Lihat Semua Proyek" & Text */}
                  <div className="lg:col-span-1 space-y-6">
                    <p className="text-xs font-mono uppercase tracking-[0.2em] text-orange-500">Hasil Nyata di Lapangan</p>
                    <h2 className="text-3xl font-display font-black tracking-tight text-stroke uppercase leading-tight text-white">
                      PERBANDINGAN SEBELUM DESAIN & SESUDAH HASIL AKHIR
                    </h2>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      Komitmen kami dalam merancang kekuatan sipil kokoh dibarengi finishing arsitektur prima terpancar jelas. Amati transformasi bangunan tua hingga menjadi tempat tinggal modern yang elegan.
                    </p>

                    <button
                      onClick={() => handleTabChange('Projects')}
                      className="inline-flex items-center gap-2 group py-3.5 px-6 rounded-full bg-orange-600 text-white font-display font-bold text-xs uppercase tracking-widest hover:bg-orange-500 transition-all shadow-lg shadow-orange-950/20"
                      id="btn-home-view-all-projects"
                    >
                      <span>Lihat Semua Proyek</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                    </button>
                  </div>

                  {/* Right Column: Before After slider */}
                  <div className="lg:col-span-2">
                    <BeforeAfterSlider
                      beforeImg={IMAGES.portfolioBeforeAfter.before}
                      afterImg={IMAGES.portfolioBeforeAfter.after}
                      beforeAlt="Rumah Sebelum Direnovasi JRG"
                      afterAlt="Hasil Renovasi Rumah Menawan JRG"
                      title="Proyek Renovasi Rumah Elite Sukaraja"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* COST CALCULATOR SECTION (RAB Kasar) */}
            <section className="max-w-6xl mx-auto px-4 md:px-8">
              <div className="text-center mb-10">
                <p className="text-xs uppercase tracking-widest font-mono text-orange-500 mb-1">Rencana Anggaran Kerja</p>
                <h2 className="text-3xl font-display font-extrabold tracking-tight uppercase text-white">ESTIMATOR BIAYA SIMULASI</h2>
                <div className="w-12 h-1 bg-orange-600 mx-auto mt-4 rounded-full" />
              </div>

              <CostCalculator />
            </section>

            {/* TESTIMONI SECTION: 3 Vertikal di Desk & Mobile */}
            <section className="max-w-7xl mx-auto px-4 md:px-8">
              <div className="text-center mb-12">
                <p className="text-xs uppercase tracking-widest font-mono text-orange-500 mb-1">Apa Kata Klien Kami</p>
                <h2 className="text-3xl font-display font-extrabold tracking-tight uppercase text-white">Kepercayaan Pelanggan</h2>
                <div className="w-12 h-1 bg-orange-600 mx-auto mt-4 rounded-full" />
              </div>

              {/* Vertikal stack as requested "homeTestimoni sampe 3 vertikal di mobile & desktop" */}
              <div className="flex flex-col gap-6 max-w-4xl mx-auto">
                {TESTIMONIALS_DATA.slice(0, 3).map((testi, idx) => (
                  <motion.div
                    key={testi.id}
                    initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col md:flex-row gap-6 p-6 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-lg relative overflow-hidden group hover:border-zinc-700 transition-colors"
                  >
                    <div className="shrink-0 flex flex-col items-center gap-2">
                      <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-orange-600 shadow-md">
                        <img
                          src={testi.avatar}
                          alt={testi.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="py-0.5 px-2 rounded-full bg-orange-950/40 border border-orange-900/40 text-[9px] font-mono font-bold text-orange-500 whitespace-nowrap">
                        {testi.projectType}
                      </span>
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-display font-bold text-base text-white">{testi.name}</h4>
                            <p className="text-zinc-500 text-xxs font-mono uppercase">{testi.role}</p>
                          </div>
                          
                          {/* Rating Star */}
                          <div className="flex text-yellow-500">
                            {[...Array(testi.rating)].map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-yellow-500" />
                            ))}
                          </div>
                        </div>

                        <p className="text-zinc-300 text-xs md:text-sm leading-relaxed italic pr-6 select-none font-serif">
                          "{testi.comment}"
                        </p>
                      </div>
                    </div>

                    <Quote className="absolute right-4 bottom-4 w-12 h-12 text-zinc-800/20 group-hover:text-orange-500/10 pointer-events-none transition-colors" />
                  </motion.div>
                ))}
              </div>
            </section>

            {/* ARTICEL SLICE: Up to 3. Clicking opens detail reading */}
            <section className="max-w-7xl mx-auto px-4 md:px-8">
              <div className="text-center mb-12">
                <p className="text-xs uppercase tracking-widest font-mono text-orange-500 mb-1">Edukatif, Profesional & Inspiratif</p>
                <h2 className="text-3xl font-display font-extrabold tracking-tight uppercase text-white">Artikel & Tips Sipil</h2>
                <div className="w-12 h-1 bg-orange-600 mx-auto mt-4 rounded-full" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {ARTICLES_DATA.slice(0, 3).map((article, idx) => (
                  <motion.article
                    key={article.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    className="flex flex-col bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-lg group hover:border-zinc-700 transition-colors"
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <OptimizedImage
                        src={article.image}
                        alt={article.title}
                        aspectClass="aspect-video"
                      />
                      <div className="absolute top-3 left-3 bg-zinc-950/80 backdrop-blur-sm px-2.5 py-1 rounded text-[10px] font-mono text-zinc-400 border border-zinc-800">
                        {article.date}
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex gap-4 text-[10px] font-mono text-zinc-400 mb-2">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-orange-500" />
                            {article.readTime}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3 text-orange-500" />
                            By {article.author}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-sm md:text-base text-white mb-2 leading-snug group-hover:text-orange-500 transition-colors line-clamp-2 uppercase">
                          {article.title}
                        </h3>
                        <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3">
                          {article.summary}
                        </p>
                      </div>

                      <button
                        onClick={() => setSelectedArticle(article)}
                        className="w-full py-2 px-4 rounded-xl bg-zinc-800 hover:bg-orange-600 text-zinc-300 hover:text-white font-sans font-bold text-xs uppercase tracking-wider text-center border border-zinc-700 hover:border-orange-500 transition-all active:scale-97"
                        id={`btn-home-read-article-${article.id}`}
                      >
                        Baca Selengkapnya
                      </button>
                    </div>
                  </motion.article>
                ))}
              </div>
            </section>

            {/* DYNAMIC HOME COMPULSORY ACCORDION FAQ */}
            <section className="bg-zinc-900/20 py-16 border-t border-zinc-900">
              <div className="max-w-4xl mx-auto px-4 md:px-8">
                <div className="text-center mb-10">
                  <p className="text-xs uppercase tracking-widest font-mono text-orange-500 mb-1">Tanya & Jawab Umum</p>
                  <h2 className="text-3xl font-display font-extrabold tracking-tight uppercase text-white">PROYEK FAQ</h2>
                  <div className="w-12 h-1 bg-orange-600 mx-auto mt-4 rounded-full" />
                </div>

                <div className="space-y-4">
                  {FAQS_DATA.slice(0, 3).map((faq) => (
                    <div
                      key={faq.id}
                      className="border border-zinc-800 rounded-xl bg-zinc-900/60 overflow-hidden"
                    >
                      <button
                        onClick={() => toggleFaq(faq.id)}
                        className="w-full p-5 text-left flex justify-between items-center gap-4 text-white hover:text-orange-500 transition-colors focus:outline-none"
                        id={`btn-home-faq-toggle-${faq.id}`}
                      >
                        <span className="font-display font-bold text-xs md:text-sm uppercase tracking-wide">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-orange-500 shrink-0 transition-transform duration-300 ${
                            faqExpanded === faq.id ? 'rotate-180' : 'rotate-0'
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {faqExpanded === faq.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <div className="px-5 pb-5 pt-1 text-zinc-400 text-xs md:text-sm leading-relaxed border-l-2 border-orange-600 bg-zinc-950/40">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* HOME CALL TO ACTION TRIGGER */}
            <section className="max-w-5xl mx-auto px-4 md:px-8">
              <div className="relative rounded-3xl bg-zinc-900 border border-orange-500/10 p-8 md:p-12 text-center overflow-hidden">
                <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-orange-600/10 blur-3xl pointer-events-none" />
                <div className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full bg-orange-600/10 blur-3xl pointer-events-none" />
                
                <h3 className="font-display font-black text-2xl md:text-4xl text-white uppercase mb-4">
                  SIAP MEMULAI BANGUN ATAU RENOVASI?
                </h3>
                <p className="text-zinc-400 text-sm max-w-2xl mx-auto mb-8 leading-relaxed">
                  Konsultasikan rancangan budget RAB kasar Anda pada tim jasarenovasibogor sekarang secara bebas biaya kargo dan survei lokasi! Kokoh, Presisi, Bergaransi Resmi.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a
                    href={`https://wa.me/6281398741980`}
                    target="_blank"
                    rel="noreferrer"
                    className="py-4 px-8 rounded-full bg-orange-600 text-white font-display font-extrabold text-xs uppercase tracking-widest hover:bg-orange-500 transition-all shadow-md"
                    id="btn-home-cta-wa"
                  >
                    Hubungi WhatsApp (Bp. Yono)
                  </a>
                  <button
                    onClick={() => handleTabChange('Contact')}
                    className="py-4 px-8 rounded-full bg-zinc-800 text-zinc-300 font-display font-bold text-xs uppercase tracking-widest hover:bg-zinc-700 transition-all border border-zinc-700"
                    id="btn-home-cta-form"
                  >
                    Kirim Form Penyelidikan
                  </button>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* ==================== SCREEN: PROJECTS (PORTFOLIO) ==================== */}
        {activeTab === 'Projects' && (
          <div id="projects-view" className="space-y-16 pb-12">
            
            {/* Header full orange with blur decorative effect */}
            <section className="relative bg-orange-600 py-16 px-4 md:px-8 overflow-hidden">
              <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 rounded-full bg-white/10 blur-[100px] pointer-events-none animate-pulse" />
              <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-black/10 blur-[100px] pointer-events-none" />

              <div className="max-w-7xl mx-auto text-center relative z-10">
                <p className="text-zinc-950 font-mono font-bold text-xs uppercase tracking-[0.2em] mb-2">Portfolio Pengerjaan Sipil</p>
                <h1 className="text-3xl md:text-5xl font-display font-black text-white tracking-widest uppercase">
                  PROYEK KONSTRUKSI PILIHAN
                </h1>
                <p className="text-orange-100 text-xs md:text-sm mt-3 max-w-xl mx-auto">
                  Berikut merupakan 3 proyek unggulan tim jasarenovasibogor yang dikerjakan dengan presisi tinggi di wilayah Bogor dan sekitarnya.
                </p>
              </div>
            </section>

            {/* List of Projects (info kiri, Visual kanan on desktop, Vertikal on mobile) */}
            <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-24">
              {IMAGES.projects.map((proj, idx) => (
                <div
                  key={proj.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-zinc-900 pb-16 last:border-0 last:pb-0"
                >
                  {/* Left Column: Info Proyek (Lg spanned 5) */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="flex items-center gap-2.5">
                      <span className="py-1 px-3 rounded bg-orange-600/10 border border-orange-500/20 text-[10px] font-mono font-bold text-orange-500 uppercase tracking-widest">
                        {proj.category}
                      </span>
                      <span className="text-zinc-500 text-xs font-mono">ID: JRGB-00{proj.id}</span>
                    </div>

                    <h2 className="font-display font-black text-2xl md:text-3xl uppercase tracking-tight text-white leading-tight">
                      {proj.title}
                    </h2>

                    <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
                      {proj.desc}
                    </p>

                    {/* Challenge & Solution (Italic description explaining details) */}
                    <div className="space-y-4 p-5 rounded-xl bg-zinc-900/60 border border-zinc-800">
                      <div>
                        <h4 className="text-red-500 font-sans font-extrabold text-[10px] uppercase tracking-wider block mb-1">
                          Tantangan Kondisi (Challenge):
                        </h4>
                        <p className="text-zinc-300 text-xs italic leading-relaxed">
                          "{proj.challenge}"
                        </p>
                      </div>

                      <div className="border-t border-zinc-800 pt-3">
                        <h4 className="text-emerald-500 font-sans font-extrabold text-[10px] uppercase tracking-wider block mb-1">
                          Solusi Penyelesaian (Solution):
                        </h4>
                        <p className="text-zinc-300 text-xs italic leading-relaxed">
                          "{proj.solution}"
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Visual (Lg spanned 7) - Slider Before After & Auto Slide Gallery Below */}
                  <div className="lg:col-span-7 space-y-6">
                    <BeforeAfterSlider
                      beforeImg={proj.before}
                      afterImg={proj.after}
                      title="Perbandingan Before-After Sipil"
                    />

                    <div className="mt-4">
                      <h4 className="text-zinc-500 font-sans font-bold text-[10px] uppercase tracking-widest mb-3">
                        Galeri Detail Pengerjaan Lapangan (Auto-Slide 3s):
                      </h4>
                      <ProjectGalleryCarousel
                        images={proj.gallery}
                        projectTitle={proj.title}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </section>

            {/* Bottom CTA for portfolio */}
            <section className="bg-zinc-900 py-16 px-4 md:px-8 border-t border-zinc-800 text-center">
              <div className="max-w-4xl mx-auto space-y-6">
                <h3 className="font-display font-black text-2xl md:text-3xl text-white uppercase">
                  INGIN HASIL PRESTISIUS SEPERTI INI?
                </h3>
                <p className="text-zinc-400 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
                  Kami mengawasi mutu beton struktur berstandar tinggi dan proses finishing rapat rapi agar nilai masa depan bangunan Anda terjaga prima.
                </p>
                <button
                  onClick={() => handleTabChange('Contact')}
                  className="py-3 px-8 rounded-full bg-orange-600 hover:bg-orange-500 text-white font-display font-bold text-xs uppercase tracking-widest transition-all"
                  id="btn-portfolio-bottom-cta"
                >
                  Hubungi Agen Survei Konstruksi →
                </button>
              </div>
            </section>

          </div>
        )}

        {/* ==================== SCREEN: SERVICES ==================== */}
        {activeTab === 'Services' && (
          <div id="services-view" className="space-y-16 pb-12">
            
            {/* Header banner */}
            <section className="bg-zinc-900 py-16 px-4 md:px-8 border-b border-zinc-800">
              <div className="max-w-4xl mx-auto text-center space-y-4">
                <p className="text-orange-500 font-mono font-bold text-xs uppercase tracking-[0.2em]">Katalog Layanan Sipil</p>
                <h1 className="text-3xl md:text-5xl font-display font-black text-white tracking-tight uppercase">
                  LAYANAN PENGERJAAN PRODUKTIF
                </h1>
                <p className="text-zinc-400 text-xs md:text-sm max-w-2xl mx-auto">
                  Setiap layanan kontraktor didukung material SNI pilihan, manajemen tukang handal, serta monitoring berkala berkala untuk hasil maksimal.
                </p>
              </div>
            </section>

            {/* Layout grid 2 kolom dengan shadow besar saat kartu layanan di-hover */}
            <section className="max-w-7xl mx-auto px-4 md:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {SERVICES_DATA.map((srv) => (
                  <motion.div
                    key={srv.id}
                    id={`service-card-${srv.id}`}
                    whileHover={{ y: -8, boxShadow: '0 25px 50px -12px rgba(234, 88, 12, 0.15)' }}
                    transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                    className="flex flex-col md:flex-row rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-xl"
                  >
                    {/* Left: Image (fixed aspect/dimensions placeholder) */}
                    <div className="w-full md:w-2/5 relative md:min-h-[280px]">
                      <OptimizedImage
                        src={srv.image}
                        alt={srv.title}
                        aspectClass="aspect-video md:aspect-full"
                        wrapperClass="h-full w-full"
                      />
                    </div>

                    {/* Right: details, bullets list */}
                    <div className="w-full md:w-3/5 p-6 md:p-8 flex flex-col justify-between">
                      <div>
                        {/* Icon and Category Title */}
                        <div className="flex items-center gap-3 text-orange-500 mb-4 bg-orange-950/20 py-1 px-3 rounded border border-orange-900/40 w-fit">
                          {getIcon(srv.iconName, "w-4 h-4")}
                          <span className="font-display font-bold text-[10px] uppercase tracking-wider">Layanan Spesialis</span>
                        </div>

                        <h3 className="font-display font-bold text-xl text-white tracking-tight mb-3 uppercase">
                          {srv.title}
                        </h3>

                        <p className="text-zinc-400 text-xs leading-relaxed mb-5">
                          {srv.desc}
                        </p>

                        {/* Bullet Points */}
                        <div className="space-y-2">
                          <p className="text-[10px] uppercase tracking-wider font-bold text-zinc-500 font-sans">Spesifikasi Cakupan Kerja:</p>
                          <ul className="space-y-2">
                            {srv.bullets.map((bullet, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0 mt-1.5" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-6 border-t border-zinc-800 mt-6 md:mt-4">
                        <button
                          onClick={() => {
                            setContactSubject(srv.title);
                            handleTabChange('Contact');
                          }}
                          className="w-full py-2.5 px-4 rounded-xl bg-zinc-800 hover:bg-orange-600 text-zinc-300 hover:text-white font-sans font-bold text-xs uppercase tracking-wider text-center border border-zinc-750 transition-all active:scale-95"
                          id={`btn-service-hire-${srv.id}`}
                        >
                          Pesan Jasa Ini Sekarang →
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

          </div>
        )}

        {/* ==================== SCREEN: ABOUT US ==================== */}
        {activeTab === 'About Us' && (
          <div id="about-view" className="space-y-16 pb-12">
            
            {/* Header info */}
            <section className="bg-zinc-900 py-16 px-4 md:px-8 border-b border-zinc-800 text-center">
              <div className="max-w-4xl mx-auto space-y-4">
                <p className="text-orange-500 font-mono font-bold text-xs uppercase tracking-[0.2em]">Profil Perusahaan Sipil</p>
                <h1 className="text-3xl md:text-5xl font-display font-black text-white tracking-tight uppercase">
                  TENTANG jasarenovasibogor
                </h1>
                <p className="text-zinc-400 text-xs md:text-sm max-w-2xl mx-auto">
                  Kami merupakan tim pemborong profesional bersertifikat berpengalaman yang telah mengabdi belasan tahun mendirikan rumah kokoh ideal di kawasan Bogor.
                </p>
              </div>
            </section>

            {/* Founder Section (Fokus: Hanya tampilkan 1 orang dengan foto besar dan quotes inspiratif) */}
            <section className="max-w-7xl mx-auto px-4 md:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Visual Founder */}
                <div className="lg:col-span-5">
                  <div className="relative rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl bg-zinc-900 aspect-[3/4] max-w-md mx-auto group">
                    <OptimizedImage
                      src={IMAGES.about.founder}
                      alt="Ir. Hendra Wijaya - CEO Founder jasarenovasibogor"
                      aspectClass="aspect-[3/4]"
                      className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 transition-all duration-700"
                    />
                    
                    {/* Caption Overlay */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent p-6 text-center">
                      <h3 className="font-display font-black text-xl text-white uppercase tracking-tight">Ir. Hendra Wijaya</h3>
                      <p className="text-orange-500 font-mono text-[10px] uppercase tracking-widest mt-1">CEO & Founder jasarenovasibogor</p>
                      <p className="text-zinc-500 text-xxs mt-2">Insinyur Sipil Senior, Universitas Terkemuka (Pengalaman 18+ Tahun)</p>
                    </div>
                  </div>
                </div>

                {/* Info Text & Personal Quote block */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 text-orange-500 py-1 px-3 rounded bg-orange-950/20 border border-orange-900/40">
                    <Award className="w-4 h-4" />
                    <span className="font-display font-bold text-[10px] uppercase tracking-wider">Pemimpin Utama</span>
                  </div>

                  <h2 className="font-display font-black text-2xl md:text-3xl text-white uppercase tracking-tight leading-tight">
                    "Kualitas Sipil Yang Kokoh Serta Kepercayaan Mutlak Adalah Pondasi Terkuat Bisnis Kami."
                  </h2>

                  <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
                    Dibawah bimbingan <strong>Ir. Hendra Wijaya</strong> dan kepemimpinan teknis lapangan dari <strong>Bp. Yono</strong>, kami telah mentransformasi ratusan hunian tapak di Depok dan Bogor. Kami mengerti bahwa membangun rumah bukan sekadar paku dan semen, melainkan mewujudkan ruang tumbuh kembang keluarga yang berharga seumur hidup.
                  </p>

                  {/* Personal Quote */}
                  <div className="relative rounded-2xl bg-zinc-900 p-6 border-l-4 border-orange-600 shadow-lg">
                    <Quote className="absolute top-4 right-4 w-10 h-10 text-zinc-800 pointer-events-none" />
                    <p className="text-zinc-300 text-sm italic font-serif leading-relaxed select-none">
                      "Sebuah rumah dikatakan sukses dibangun bukan hanya karena keindahan fasad visualnya yang menawan, melainkan ketika penghuninya merasa aman di dalam perlindungan beton yang siku, presisi, dan kokoh tanpa kekhawatiran atap bocor atau fondasi amblas saat musim hujan ekstrem Bogor tiba."
                    </p>
                    <div className="mt-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-orange-600 flex items-center justify-center text-white font-bold text-xs uppercase">
                        HW
                      </div>
                      <div>
                        <p className="text-white text-xs font-bold font-sans">Ir. Hendra Wijaya</p>
                        <p className="text-zinc-500 text-[10px] font-mono">Pernyataan Visi Direksi</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* Visi & Misi dengan animasi stagger */}
            <section className="bg-zinc-900 py-16 px-4 md:px-8 border-y border-zinc-800">
              <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
                  
                  {/* Vision Column */}
                  <div className="lg:col-span-5 space-y-6 flex flex-col justify-center">
                    <div className="flex items-center gap-2 text-orange-500">
                      <Compass className="w-5 h-5" />
                      <span className="font-display font-bold text-xs uppercase tracking-widest">Arah & Integrasi</span>
                    </div>

                    <h2 className="font-display font-black text-2xl md:text-3xl text-stroke text-white uppercase leading-none">
                      VISI PERUSAHAAN
                    </h2>

                    <p className="text-zinc-300 text-sm leading-relaxed italic bg-zinc-950 p-6 rounded-2xl border-l-2 border-orange-600 shadow-md">
                      "{VISION_MISSION.vision}"
                    </p>
                  </div>

                  {/* Mission Column (Stagger entrance sim) */}
                  <div className="lg:col-span-7 space-y-6">
                    <h2 className="font-display font-black text-2xl uppercase text-white tracking-widest pl-1">
                      MISI UTAMA <span className="text-orange-500">KAMI</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {VISION_MISSION.missions.map((mission, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 15 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.1, duration: 0.4 }}
                          className="p-5 rounded-xl border border-zinc-800 bg-zinc-950 hover:border-orange-500/30 transition-all group"
                        >
                          <div className="w-8 h-8 rounded bg-orange-600/10 text-orange-500 flex items-center justify-center font-bold text-xs mb-3 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                            0{idx + 1}
                          </div>
                          <h4 className="font-display font-bold text-[13px] text-white uppercase mb-1.5">
                            {mission.title}
                          </h4>
                          <p className="text-zinc-400 text-xxs leading-relaxed">
                            {mission.desc}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </section>

          </div>
        )}

        {/* ==================== SCREEN: FAQ (CHRONO-DETAILED ACCORDION) ==================== */}
        {activeTab === 'FAQ' && (
          <div id="faq-view" className="space-y-16 pb-12">
            
            {/* Header */}
            <section className="bg-zinc-900 py-16 px-4 md:px-8 border-b border-zinc-800 text-center">
              <div className="max-w-4xl mx-auto space-y-4">
                <p className="text-orange-500 font-mono font-bold text-xs uppercase tracking-[0.2em]">Pusat Informasi</p>
                <h1 className="text-3xl md:text-5xl font-display font-black text-white tracking-tight uppercase">
                  TANYA & JAWAB INTERAKTIF
                </h1>
                <p className="text-zinc-400 text-xs md:text-sm max-w-2xl mx-auto">
                  Semua jawaban mengenai cakupan biaya renovasi, perihal survei lokasi, durasi pekerjaan struktural, hingga garansi konstruksi jasarenovasibogor.
                </p>
              </div>
            </section>

            {/* Accordion Categorized container */}
            <section className="max-w-4xl mx-auto px-4 md:px-8">
              
              {/* Category Filter Chips minimal style with orange accent */}
              <div className="flex flex-wrap gap-2 justify-center mb-8">
                {(['semua', 'layanan', 'biaya', 'waktu'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFaqCategory(cat)}
                    className={`py-2 px-4 rounded-full text-xs font-display font-bold uppercase tracking-wider border transition-all ${
                      faqCategory === cat
                        ? 'bg-orange-600 text-white border-orange-500'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white hover:bg-zinc-850'
                    }`}
                  >
                    {cat === 'semua' ? 'Semua Kategori' : cat}
                  </button>
                ))}
              </div>

              {/* Accordion List minimal styling with active orange indicator */}
              <div className="space-y-4">
                {FAQS_DATA.filter((item) => faqCategory === 'semua' || item.category === faqCategory).map((faq) => (
                  <div
                    key={faq.id}
                    className="border border-zinc-800 rounded-xl bg-zinc-900/40 hover:border-zinc-700 transition-colors"
                  >
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full p-5 text-left flex justify-between items-center gap-4 text-white hover:text-orange-500 transition-colors focus:outline-none"
                      id={`btn-faq-tab-toggle-${faq.id}`}
                    >
                      <span className="font-display font-bold text-xs md:text-sm uppercase tracking-wider flex items-center gap-2">
                        <HelpCircle className="w-4 h-4 text-orange-500 shrink-0" />
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-orange-500 shrink-0 transition-transform duration-300 ${
                          faqExpanded === faq.id ? 'rotate-180' : 'rotate-0'
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {faqExpanded === faq.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className="px-5 pb-5 pt-1 text-zinc-300 text-xs md:text-sm leading-relaxed border-l-2 border-orange-600 bg-zinc-950/40">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </section>

          </div>
        )}

        {/* ==================== SCREEN: CONTACT ==================== */}
        {activeTab === 'Contact' && (
          <div id="contact-view" className="space-y-16 pb-12">
            
            {/* Header info */}
            <section className="bg-zinc-900 py-16 px-4 md:px-8 border-b border-zinc-800 text-center">
              <div className="max-w-4xl mx-auto space-y-4">
                <p className="text-orange-500 font-mono font-bold text-xs uppercase tracking-[0.2em]">Saluran Hubung</p>
                <h1 className="text-3xl md:text-5xl font-display font-black text-white tracking-tight uppercase">
                  HUBUNGI TIM KAMI
                </h1>
                <p className="text-zinc-400 text-xs md:text-sm max-w-2xl mx-auto">
                  Jangan ragu tanyakan perihal budget struktur sipil atau hubungi langsung untuk survei lokasi tapak di Bogor secara gratis.
                </p>
              </div>
            </section>

            {/* Layout dua column */}
            <section className="max-w-7xl mx-auto px-4 md:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                
                {/* Column Kiri: Contact details in elegant Zinc-900 boxes */}
                <div className="space-y-6">
                  <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 md:p-8 space-y-6 shadow-xl">
                    <h3 className="font-display font-black text-lg text-white mb-2 uppercase tracking-wide">
                      INFORMASI HUBUNGI & DIREKSI
                    </h3>
                    
                    <div className="space-y-6 text-zinc-300">
                      
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-zinc-800 text-orange-500 rounded-xl border border-zinc-700/60 shrink-0">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-widest">Alamat Kantor Resmi</p>
                          <p className="text-xs md:text-sm leading-relaxed text-white mt-1 font-sans">{companyAddress}</p>
                          <p className="text-orange-500 text-[10px] font-mono uppercase mt-2 italic">Pemilik Rumah: Bp. Yono</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-zinc-800 text-orange-400 rounded-xl border border-zinc-700/60 shrink-0">
                          <Phone className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-widest">Panggilan Telepon Agen</p>
                          <p className="text-xs md:text-sm leading-relaxed text-white mt-1 font-mono">{companyPhone}</p>
                          <p className="text-zinc-500 text-xxs mt-0.5">Dapat dihubungi pada jam kerja: 08.00 - 17.00 WIB</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-zinc-800 text-emerald-500 rounded-xl border border-zinc-700/60 shrink-0">
                          <MessageSquare className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-widest">WhatsApp Chat Langsung</p>
                          <p className="text-xs md:text-sm leading-relaxed text-emerald-400 mt-1 font-mono">{companyPhone}</p>
                          <p className="text-zinc-500 text-xxs mt-0.5">Respon cepat chat 24 jam</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-zinc-800 text-orange-500 rounded-xl border border-zinc-700/60 shrink-0">
                          <Mail className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-widest">Alamat Penyelidikan Email</p>
                          <p className="text-xs md:text-sm leading-relaxed text-white mt-1 font-mono">{companyEmail}</p>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Elegant decorative prompt block */}
                  <div className="rounded-2xl border border-orange-500/10 bg-orange-950/10 p-6 flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-orange-500 shrink-0 animate-spin mt-0.5" />
                    <div>
                      <p className="text-orange-500 font-display font-bold text-xs uppercase tracking-wider">Garansi Penuh 1 Tahun</p>
                      <p className="text-zinc-400 text-xxs leading-relaxed mt-1">
                        Seluruh proyek bangun baru & renovasi kami dilindungi garansi tertulis bermaterai untuk membebaskan Anda dari masalah setelah serah terima selesai pengerjaan!
                      </p>
                    </div>
                  </div>
                </div>

                {/* Column Kanan: Formulir kontak dengan input bersih */}
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 md:p-8 shadow-xl">
                  {isContactSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4"
                    >
                      <div className="w-16 h-16 rounded-full bg-emerald-600/10 text-emerald-500 border border-emerald-500 flex items-center justify-center animate-bounce">
                        <CheckCircle className="w-8 h-8" />
                      </div>
                      <h3 className="font-display font-bold text-lg text-white uppercase">Formulir Terkirim Sukses!</h3>
                      <p className="text-zinc-400 text-xs leading-relaxed max-w-sm">
                        Terima kasih, data Anda telah tercatat pada sistem kami. Halaman web sedang diarahkan otomatis ke konsultan Bp. Yono di WhatsApp...
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-5" id="contact-form">
                      <h3 className="font-display font-black text-lg text-white mb-2 uppercase tracking-wide">
                        FORMULIR PENYELIDIKAN PROYEK
                      </h3>
                      <div className="w-12 h-1 bg-orange-600 mb-6 rounded-full" />

                      {/* Name input */}
                      <div>
                        <label className="block text-zinc-400 text-[10px] uppercase font-mono tracking-widest mb-1">
                          Nama Lengkap Anda
                        </label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Contoh: Bapak Ahmad Basuri"
                          className="w-full bg-zinc-950 border border-zinc-830 rounded-xl py-3 px-4 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                        />
                      </div>

                      {/* Phone/WA */}
                      <div>
                        <label className="block text-zinc-400 text-[10px] uppercase font-mono tracking-widest mb-1">
                          Nomor WhatsApp (Aktif)
                        </label>
                        <input
                          type="tel"
                          required
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          placeholder="Contoh: 0812XXXXXXXX"
                          className="w-full bg-zinc-950 border border-zinc-830 rounded-xl py-3 px-4 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 font-mono"
                        />
                      </div>

                      {/* Subject Jasa */}
                      <div>
                        <label className="block text-zinc-400 text-[10px] uppercase font-mono tracking-widest mb-1">
                          Kebutuhan Jasa Konstruksi
                        </label>
                        <select
                          value={contactSubject}
                          onChange={(e) => setContactSubject(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-830 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                        >
                          <option value="Bangun Rumah Baru">Bangun Rumah Baru</option>
                          <option value="Renovasi Rumah Total">Renovasi Rumah Total</option>
                          <option value="Desain Arsitektur &amp; Interior">Desain Arsitektur &amp; Interior</option>
                          <option value="Pasang Atap Baja Ringan">Pasang Atap Baja Ringan</option>
                          <option value="Sipil / Finishing Lainnya">Sipil / Finishing Lainnya</option>
                        </select>
                      </div>

                      {/* Message text */}
                      <div>
                        <label className="block text-zinc-400 text-[10px] uppercase font-mono tracking-widest mb-1">
                          Deskripsi Rencana / Estimasi Luas (Opsional)
                        </label>
                        <textarea
                          rows={4}
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          placeholder="Menerangkan luas lokasi, jumlah tingkat lantai, serta preferensi model atap..."
                          className="w-full bg-zinc-950 border border-zinc-830 rounded-xl py-3 px-4 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-display font-extrabold text-xs uppercase tracking-widest transition-all shadow-md mt-4 flex items-center justify-center gap-2 cursor-pointer active:scale-97"
                        id="btn-contact-form-submit"
                      >
                        <MessageSquare className="w-4 h-4 fill-white" />
                        <span>Kirim &amp; Hubungi WhatsApp Bp. Yono</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </section>

            {/* Static Google Maps placeholder image with interactive pinpoint overlay at the bottom of contact */}
            <section className="bg-zinc-900 py-12 px-4 md:px-8 border-y border-zinc-800 text-center">
              <div className="max-w-4xl mx-auto space-y-8">
                <div>
                  <p className="text-orange-500 font-mono font-bold text-xs uppercase tracking-widest mb-1">Visualisasi Lokasi Kami</p>
                  <h3 className="font-display font-black text-xl text-white uppercase">MAPS PLACEHOLDER INTERAKTIF</h3>
                  <p className="text-zinc-500 text-xs">Arahkan kursor atau klik pin peta untuk membuka navigasi GPS langsung</p>
                </div>

                {/* Stylish placeholder map representing static maps with interactive pin */}
                <div className="relative rounded-2xl overflow-hidden aspect-video max-w-2xl mx-auto border border-zinc-800 shadow-2xl bg-zinc-950 flex items-center justify-center group cursor-pointer">
                  {/* Static Map Styling Layer */}
                  <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
                  
                  {/* Decorative road lines in SVG representation */}
                  <svg className="absolute inset-0 w-full h-full text-zinc-800 stroke-[1.5]" fill="none">
                    <line x1="0" y1="100" x2="100%" y2="100" />
                    <line x1="0" y1="200" x2="100%" y2="400" />
                    <line x1="200" y1="0" x2="200" y2="100%" />
                    <line x1="450" y1="0" x2="200" y2="100%" />
                    <circle cx="300" cy="150" r="140" strokeWidth="1" strokeDasharray="4 4" />
                  </svg>

                  {/* Pulsing address description label on top */}
                  <div className="absolute top-4 inset-x-4 mx-auto z-10 w-fit py-1.5 px-4 rounded-full bg-zinc-900/90 border border-zinc-800 backdrop-blur-sm text-[10px] font-mono font-bold text-orange-500 uppercase tracking-widest select-none">
                    Cilodong, Depok Barat (Wilayah Layanan Bogor Raya)
                  </div>

                  {/* PULSING INTERACTIVE PIN */}
                  <a
                    href="https://maps.google.com/?q=Jl.%20Kp.%20Sawah%20Rt%20003/001%20Jati%20Mulya%20Cilodong%20Depok"
                    target="_blank"
                    rel="noreferrer"
                    className="relative z-10 flex flex-col items-center gap-2 group-hover:scale-110 transition-transform"
                  >
                    {/* Ripple Rings */}
                    <span className="absolute inline-flex h-12 w-12 rounded-full bg-orange-600/30 animate-ping -top-2"></span>
                    
                    {/* Actual Pin element */}
                    <div className="w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center shadow-lg border border-white">
                      <MapPin className="w-5 h-5 stroke-[2.5]" />
                    </div>

                    <div className="py-2 px-3 rounded bg-zinc-950 text-white font-sans font-black text-[10px] tracking-wider uppercase border border-zinc-800 shadow-xl max-w-[150px] leading-tight text-center">
                      KLIK: BUKA Bp. Yono GPS
                    </div>
                  </a>
                </div>
              </div>
            </section>

          </div>
        )}

      </main>

      {/* 4. REAL INTERACTIVE IFRAME MAP UNDER EVERY SINGLE PAGE (Except Contact which already has both layout styles) */}
      <InteractiveMap />

      {/* 5. GORGEOUS STYLIZED FOOTER */}
      <footer className="w-full bg-zinc-950 border-t border-zinc-900 py-16 px-4 md:px-8 text-zinc-400 text-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          
          {/* Corporate section */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-white">
              <div className="p-2 rounded bg-orange-600 text-white">
                <HardHat className="w-4 h-4 stroke-[2.5]" />
              </div>
              <span className="font-display font-black text-base text-white tracking-widest uppercase">
                jasarenovasibogor
              </span>
            </div>
            
            <p className="leading-relaxed text-zinc-500 max-w-sm text-[11px]">
              Solusi terpercaya pembangun struktur rumah tangguh, aman, siku, dan bergaransi resmi di Bogor, Cilodong, Sukaraja, Sentul, Cibinong, dan sekitarnya.
            </p>
            
            <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
              Bp. Yono • Berorientasi Kualitas & Ketepatan Waktu
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-white font-display font-bold text-[11px] uppercase tracking-wider">NAVIGASI SITUS</h4>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              {['Home', 'Projects', 'Services', 'About Us', 'FAQ', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => handleTabChange(item)}
                  className="text-left text-zinc-400 hover:text-orange-500 transition-colors py-0.5 focus:outline-none"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Contacts details */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-white font-display font-bold text-[11px] uppercase tracking-wider">SALURAN RESPONS</h4>
            <ul className="space-y-2 text-[11px]">
              <li className="flex items-center gap-2 text-zinc-500">
                <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                <span className="line-clamp-2">{companyAddress}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                <span className="font-mono text-zinc-300">Call / WA: {companyPhone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                <span className="font-mono text-zinc-400">Email: {companyEmail}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal copyright label */}
        <div className="max-w-7xl mx-auto border-t border-zinc-900 pt-8 mt-12 flex flex-col md:flex-row items-center justify-between gap-4 text-zinc-600 text-[10px]">
          <p>
            &copy; {new Date().getFullYear()} jasarenovasibogor. All Rights Reserved. Hak Cipta Dilindungi Undang-Undang.
          </p>
          <div className="flex gap-4 font-mono">
            <span>Siku & Presisi</span>
            <span>Garansi Struktur 1 Tahun</span>
          </div>
        </div>
      </footer>

      {/* 6. EXTENDED ARTICLE READER TRANSITIONAL MODAL */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-sm"
            id="article-detail-modal"
          >
            {/* Click outside backdrop close handler */}
            <div className="absolute inset-0" onClick={() => setSelectedArticle(null)} />

            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              className="relative w-full max-w-3xl bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col"
            >
              {/* Image banner on top */}
              <div className="relative h-44 md:h-64 shrink-0">
                <OptimizedImage
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  aspectClass="aspect-full"
                  className="w-full h-full object-cover"
                />
                
                {/* Close Button overlay */}
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-zinc-950/80 hover:bg-orange-600 text-white border border-zinc-800 focus:outline-none transition-colors"
                  aria-label="Close modal"
                  id="btn-close-article-modal"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-4 py-1 px-2.5 rounded bg-orange-600 text-white font-mono font-bold text-[9px] uppercase tracking-wider">
                  {selectedArticle.date}
                </div>
              </div>

              {/* Scrollable text container */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-4">
                <div className="flex gap-4 text-[10px] font-mono text-zinc-500 border-b border-zinc-800 pb-3">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-orange-500" />
                    {selectedArticle.readTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-orange-500" />
                    Penulis: {selectedArticle.author}
                  </span>
                </div>

                <h3 className="font-display font-black text-lg md:text-2xl text-white uppercase tracking-tight leading-tight">
                  {selectedArticle.title}
                </h3>

                <p className="text-orange-500 text-xs italic font-serif leading-relaxed font-sans font-medium pl-3 border-l-2 border-orange-500">
                  "{selectedArticle.summary}"
                </p>

                <div className="text-zinc-300 text-xs md:text-sm leading-relaxed space-y-4 pt-2">
                  <p>{selectedArticle.content}</p>
                  <p>
                    Dalam pengerjaannya, tim <strong>jasarenovasibogor</strong> memastikan standar mutu mutu sipil yang presisi, pengujian material berkala, serta rancangan bukaan ventilasi udara alami yang ramah energi. Hubungi direksi lapangan kami, <strong>Bp. Yono</strong>, untuk berdiskusi lebih lanjut terkait kebutuhan atap baja ringan, dak beton, pengecatan, maupun struktur sipil secara keseluruhan.
                  </p>
                </div>
              </div>

              {/* Footer CTA in modal */}
              <div className="p-4 bg-zinc-950 border-t border-zinc-800 flex justify-end gap-3 shrink-0">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="py-2 px-5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-sans font-bold text-xs uppercase"
                >
                  Tutup
                </button>
                <button
                  onClick={() => {
                    setSelectedArticle(null);
                    setContactSubject(`Konsultasi: ${selectedArticle.title}`);
                    handleTabChange('Contact');
                  }}
                  className="py-2 px-5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-sans font-bold text-xs uppercase tracking-wider"
                >
                  Tanya Bp. Yono
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
