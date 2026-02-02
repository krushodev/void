/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Globe, Feather, Scissors, MapPin, Menu, X, ArrowRight, ChevronLeft, ChevronRight, Star, Maximize2, Layers, PenTool } from 'lucide-react';
import FluidBackground from './components/FluidBackground';
import GradientText from './components/GlitchText';
import CustomCursor from './components/CustomCursor';
import ProductCard from './components/ArtistCard';
import AIChat from './components/AIChat';
import { Product } from './types';
import { PRODUCT_CATALOG } from './constants/products';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Handle keyboard navigation for product modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedProduct) return;
      if (e.key === 'ArrowLeft') navigateProduct('prev');
      if (e.key === 'ArrowRight') navigateProduct('next');
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProduct]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navigateProduct = (direction: 'next' | 'prev') => {
    if (!selectedProduct) return;
    const currentIndex = PRODUCT_CATALOG.findIndex(a => a.id === selectedProduct.id);
    let nextIndex;
    if (direction === 'next') {
      nextIndex = (currentIndex + 1) % PRODUCT_CATALOG.length;
    } else {
      nextIndex = (currentIndex - 1 + PRODUCT_CATALOG.length) % PRODUCT_CATALOG.length;
    }
    setSelectedProduct(PRODUCT_CATALOG[nextIndex]);
  };

  return (
    <div className="relative min-h-screen text-[#1C1C1C] selection:bg-[#3A2A1F] selection:text-[#FAF6F1] cursor-auto md:cursor-none overflow-x-hidden">
      <CustomCursor />
      <FluidBackground />
      <AIChat />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-12 py-6 bg-[#FAF6F1]/80 backdrop-blur-md border-b border-[#3A2A1F]/5">
        <div className="font-heading text-xl md:text-2xl font-bold tracking-[0.2em] text-[#3A2A1F] cursor-default z-50">VOID</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-12 text-xs font-bold tracking-[0.15em] uppercase text-[#6B4F3F]">
          {['Collection', 'Concept'].map(item => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="hover:text-[#3A2A1F] transition-colors cursor-pointer bg-transparent border-none relative group"
              data-hover="true"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#3A2A1F] transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-6">
          <button className="hidden md:flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#3A2A1F] hover:text-[#6B4F3F] transition-colors" data-hover="true">
            Cart (0)
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-[#3A2A1F] z-50 relative w-10 h-10 flex items-center justify-center" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-[#FAF6F1] flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {['Collection', 'Concept'].map(item => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-3xl font-heading font-light text-[#3A2A1F] hover:text-[#6B4F3F] transition-colors uppercase bg-transparent border-none"
              >
                {item}
              </button>
            ))}

            <div className="absolute bottom-10 flex gap-6 text-[#6B4F3F] text-xs tracking-widest uppercase">
              <span>Instagram</span>
              <span>TikTok</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <header className="relative h-[100svh] min-h-[600px] flex flex-col items-center justify-center overflow-hidden px-4">
        <motion.div style={{ y, opacity }} className="z-10 text-center flex flex-col items-center w-full max-w-7xl pb-24 md:pb-20">
          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex items-center gap-3 md:gap-6 text-[10px] md:text-xs font-mono text-[#6B4F3F] tracking-[0.3em] uppercase mb-8"
          >
            <span>Est. 2026</span>
            <span className="w-8 h-px bg-[#3A2A1F]" />
            <span>Oversize Studio</span>
          </motion.div>

          {/* Main Title */}
          <div className="relative w-full flex justify-center items-center">
            <GradientText text="VOID / SILHOUETTE" as="h1" className="text-[12vw] md:text-[10vw] leading-[0.8] font-bold tracking-tighter text-center text-[#1C1C1C]" />
          </div>

          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.5, delay: 0.5, ease: 'circOut' }} className="w-full max-w-sm h-px bg-[#3A2A1F] mt-8 mb-8 opacity-20" />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-sm md:text-lg font-light max-w-lg mx-auto text-[#1C1C1C]/80 leading-relaxed px-4"
          >
            Redefining proportion through structural minimalism and earth tones.
          </motion.p>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            onClick={() => scrollToSection('collection')}
            className="mt-12 px-10 py-4 bg-[#3A2A1F] text-[#FAF6F1] text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#6B4F3F] transition-colors duration-500"
            data-hover="true"
          >
            Shop Collection
          </motion.button>
        </motion.div>

        {/* MARQUEE */}
        <div className="absolute bottom-12 md:bottom-16 left-0 w-full py-4 bg-[#3A2A1F] text-[#FAF6F1] z-20 overflow-hidden shadow-2xl">
          <motion.div className="flex w-fit will-change-transform" animate={{ x: '-50%' }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}>
            {[0, 1].map(key => (
              <div key={key} className="flex whitespace-nowrap shrink-0">
                {[...Array(4)].map((_, i) => (
                  <span key={i} className="text-xl md:text-3xl font-heading font-light px-12 flex items-center gap-8 tracking-widest">
                    HEAVYWEIGHT COTTON <span className="text-[#6B4F3F] text-lg">●</span>
                    ETHICAL PRODUCTION <span className="text-[#6B4F3F] text-lg">●</span>
                    ARCHITECTURAL FIT <span className="text-[#6B4F3F] text-lg">●</span>
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </header>

      {/* COLLECTION SECTION */}
      <section id="collection" className="relative z-10 py-20 md:py-32 bg-[#FAF6F1]">
        <div className="max-w-[1800px] mx-auto px-4 md:px-0">
          <div className="flex flex-col items-center mb-16 md:mb-24 px-4">
            <h2 className="text-4xl md:text-6xl font-heading font-medium text-[#3A2A1F] uppercase tracking-tighter mb-4">The Catalog</h2>
            <p className="text-[#6B4F3F] font-mono text-xs uppercase tracking-widest">Season 04 / Earth</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#3A2A1F]/10">
            {PRODUCT_CATALOG.map(product => (
              <ProductCard key={product.id} artist={product} onClick={() => setSelectedProduct(product)} />
            ))}
          </div>
        </div>
      </section>

      {/* CONCEPT SECTION (Formerly Ethos) */}
      <section id="concept" className="relative z-10 py-24 md:py-40 bg-[#FAF6F1] overflow-hidden border-t border-[#3A2A1F]/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
          <div className="flex flex-col md:flex-row gap-16 md:gap-24 items-center">
            {/* Visual Side - Left */}
            <div className="w-full md:w-1/2 relative">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="aspect-[3/4] overflow-hidden bg-[#E5E5E5] relative z-10"
              >
                <img src="/src/assets/images/image7.png" className="object-cover w-full h-full hover:scale-105 transition-transform duration-1000 ease-out" alt="Void Concept" />
                {/* Decorative elements */}
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#3A2A1F] -z-10" />
                <div className="absolute top-6 left-6 w-full h-full border border-[#3A2A1F] pointer-events-none mix-blend-multiply opacity-20" />
              </motion.div>
            </div>

            {/* Text Side - Right */}
            <div className="w-full md:w-1/2">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
                <span className="text-[#6B4F3F] font-mono text-xs tracking-[0.3em] uppercase block mb-6">The Philosophy</span>
                <h2 className="text-4xl md:text-6xl font-heading font-bold text-[#3A2A1F] leading-[0.9] mb-8">
                  Form Follows <br /> <span className="opacity-40">Silence</span>
                </h2>
                <div className="space-y-6 text-[#1C1C1C]/80 font-light leading-relaxed text-lg">
                  <p>Void is an exploration of space. The space between the garment and the skin is where true comfort defines itself.</p>
                  <p>
                    We reject the noise of temporary trends. Instead, we construct <span className="text-[#3A2A1F] font-medium border-b border-[#3A2A1F]/20">architectural silhouettes</span> using
                    fabrics that possess their own gravity.
                  </p>
                  <p>Our palette is drawn from the shadows—deep browns, organic beiges, and absolute blacks. Clothes that serve as a sanctuary.</p>
                </div>

                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-[#3A2A1F]/10 pt-8">
                  <div className="group">
                    <div className="mb-3 p-3 bg-[#3A2A1F]/5 w-fit rounded-full group-hover:bg-[#3A2A1F] group-hover:text-[#FAF6F1] transition-colors duration-300">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                    <h4 className="font-heading text-lg text-[#3A2A1F] mb-1">Volume</h4>
                    <p className="text-sm text-[#6B4F3F] leading-snug">Generous cuts designed to drape, not cling.</p>
                  </div>
                  <div className="group">
                    <div className="mb-3 p-3 bg-[#3A2A1F]/5 w-fit rounded-full group-hover:bg-[#3A2A1F] group-hover:text-[#FAF6F1] transition-colors duration-300">
                      <Layers className="w-5 h-5" />
                    </div>
                    <h4 className="font-heading text-lg text-[#3A2A1F] mb-1">Texture</h4>
                    <p className="text-sm text-[#6B4F3F] leading-snug">480gsm cottons that build structure.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-[#3A2A1F]/10 py-12 md:py-16 bg-[#FAF6F1]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div>
            <div className="font-heading text-3xl font-bold tracking-widest mb-4 text-[#3A2A1F]">VOID</div>
            <div className="flex gap-2 text-xs font-mono text-[#6B4F3F]">
              <span>&copy; 2026 Void</span>
            </div>
          </div>

          <div className="flex gap-8 flex-wrap">
            {['Instagram', 'Returns', 'Legal'].map(link => (
              <a key={link} href="#" className="text-[#3A2A1F]/60 hover:text-[#3A2A1F] font-bold uppercase text-[10px] tracking-widest transition-colors cursor-pointer" data-hover="true">
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center p-0 md:p-8 bg-[#3A2A1F]/40 backdrop-blur-md cursor-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={e => e.stopPropagation()}
              className="relative w-full h-full md:h-auto max-w-6xl bg-[#FAF6F1] overflow-hidden flex flex-col md:flex-row shadow-2xl shadow-[#3A2A1F]/20"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 z-20 p-2 text-[#3A2A1F] hover:bg-[#3A2A1F] hover:text-[#FAF6F1] transition-colors rounded-full border border-[#3A2A1F]/10"
                data-hover="true"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Navigation Buttons */}
              <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-4 z-20 md:hidden pointer-events-none">
                <div className="pointer-events-auto flex gap-4">
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      navigateProduct('prev');
                    }}
                    className="p-3 bg-[#FAF6F1] text-[#3A2A1F] rounded-full border border-[#3A2A1F]/10"
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      navigateProduct('next');
                    }}
                    className="p-3 bg-[#FAF6F1] text-[#3A2A1F] rounded-full border border-[#3A2A1F]/10"
                  >
                    <ChevronRight />
                  </button>
                </div>
              </div>

              <button
                onClick={e => {
                  e.stopPropagation();
                  navigateProduct('prev');
                }}
                className="hidden md:block absolute left-4 top-1/2 -translate-y-1/2 z-20 p-4 text-[#3A2A1F] hover:bg-[#3A2A1F] hover:text-[#FAF6F1] transition-colors rounded-full border border-[#3A2A1F]/10 bg-[#FAF6F1]/50 backdrop-blur"
                data-hover="true"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={e => {
                  e.stopPropagation();
                  navigateProduct('next');
                }}
                className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 z-20 p-4 text-[#3A2A1F] hover:bg-[#3A2A1F] hover:text-[#FAF6F1] transition-colors rounded-full border border-[#3A2A1F]/10 bg-[#FAF6F1]/50 backdrop-blur"
                data-hover="true"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Image Side */}
              <div className="w-full md:w-[55%] h-[50vh] md:h-[80vh] relative overflow-hidden bg-[#E5E5E5]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedProduct.id}
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>
              </div>

              {/* Content Side */}
              <div className="w-full md:w-[45%] p-8 md:p-16 flex flex-col justify-center bg-[#FAF6F1] relative">
                <motion.div key={selectedProduct.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
                  <div className="flex items-center gap-3 text-[#6B4F3F] mb-6">
                    <span className="font-mono text-xs tracking-[0.2em] uppercase border border-[#6B4F3F]/30 px-2 py-1">{selectedProduct.category}</span>
                    <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#3A2A1F]">{selectedProduct.day}</span>
                  </div>

                  <h3 className="text-4xl md:text-5xl font-heading font-bold uppercase leading-none mb-4 text-[#1C1C1C]">{selectedProduct.name}</h3>

                  <p className="text-2xl text-[#3A2A1F] font-light tracking-wide mb-8">{selectedProduct.price}</p>

                  <div className="h-px w-full bg-[#3A2A1F]/10 mb-8" />

                  <p className="text-[#1C1C1C]/70 leading-relaxed text-sm md:text-base font-light mb-10">{selectedProduct.description}</p>

                  <div className="space-y-4">
                    <div className="flex justify-between text-xs uppercase tracking-widest text-[#3A2A1F]">
                      <span>Size</span>
                      <span className="underline cursor-pointer">Size Guide</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {['S', 'M', 'L', 'XL'].map(size => (
                        <button key={size} className="border border-[#3A2A1F]/20 py-3 text-sm hover:bg-[#3A2A1F] hover:text-[#FAF6F1] transition-colors">
                          {size}
                        </button>
                      ))}
                    </div>

                    <button className="w-full bg-[#3A2A1F] text-[#FAF6F1] py-4 mt-6 text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#6B4F3F] transition-colors">Add to Cart</button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
