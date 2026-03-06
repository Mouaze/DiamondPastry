"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import CartDrawer from "@/components/shop/CartDrawer";
import ProductCard from "@/components/shop/ProductCard";
import pastries from "@/data/pastries.json";
import { ChevronDown, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#fdfaf5]">
      <Navbar onOpenCart={() => setIsCartOpen(true)} />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Diamond Pastry"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-[#4a3728]/40 backdrop-blur-[2px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-[0.3em] mb-6">
              Haute Pâtisserie Française
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-white serif mb-8 leading-[0.9] tracking-tighter">
              L'Élégance <br />
              <span className="text-[#d4af37]">Sucrée.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-xl mx-auto mb-10 font-medium leading-relaxed">
              Découvrez nos créations artisanales où chaque bouchée raconte une histoire de passion et de raffinement.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <button
                onClick={() => document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-[#4a3728] px-10 py-4 rounded-full font-bold tracking-widest uppercase hover:bg-[#d4af37] hover:text-white transition-all duration-300 shadow-xl"
              >
                Découvrir le catalogue
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 cursor-pointer"
        >
          <ChevronDown size={32} strokeWidth={1} />
        </motion.div>
      </section>

      {/* Catalogue Section */}
      <section id="catalogue" className="py-32 container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-black text-[#4a3728] serif mb-6 tracking-tight">
              Nos Créations <span className="text-[#d4af37]">Signature</span>
            </h2>
            <p className="text-[#4a3728]/60 font-medium leading-relaxed">
              Sélectionnées avec soin, nos pâtisseries allient traditions séculaires et techniques d'avant-garde pour un plaisir visuel et gustatif sans égal.
            </p>
          </div>
          <div className="flex gap-4 mb-2">
            {["Tous", "Macarons", "Gâteaux", "Tartes"].map((cat) => (
              <button
                key={cat}
                className="text-xs font-bold uppercase tracking-widest pb-1 border-b-2 border-transparent hover:border-[#d4af37] transition-all"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {pastries.map((pastry) => (
            <ProductCard key={pastry.id} product={pastry} />
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-white py-32 border-y border-[#4a3728]/5">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl scale-95 hover:scale-100 transition-transform duration-700">
              <img
                src="https://images.unsplash.com/photo-1481391243133-f96216dcb5d2?auto=format&fit=crop&q=80&w=800"
                alt="Chef Diamond"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-[#d4af37] text-white p-12 rounded-[2rem] hidden lg:block shadow-xl">
              <p className="text-4xl font-black serif leading-tight">100%<br />Artisanal</p>
            </div>
          </div>

          <div>
            <span className="text-[#d4af37] text-sm font-bold uppercase tracking-[0.3em] mb-4 block">Notre Philosophie</span>
            <h2 className="text-4xl md:text-5xl font-black text-[#4a3728] serif mb-8 leading-tight">
              Le respect absolu <br /> des matières premières.
            </h2>
            <p className="text-[#4a3728]/70 text-lg leading-relaxed mb-10 font-medium">
              Nous collaborons exclusivement avec des producteurs locaux pour garantir une fraîcheur irréprochable. Du beurre AOP des Charentes à la vanille bourbon, chaque ingrédient est choisi pour sa perfection.
            </p>
            <button className="flex items-center gap-3 text-[#4a3728] font-bold uppercase tracking-widest group">
              En savoir plus sur nos engagements
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform text-[#d4af37]" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer Simulation */}
      <footer className="bg-[#fdfaf5] py-20 border-t border-[#4a3728]/5 overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-3xl font-black serif tracking-tighter text-[#4a3728] mb-8">
            DIAMOND<span className="text-[#d4af37]">PASTRY</span>
          </h1>
          <div className="flex justify-center gap-8 text-xs font-bold uppercase tracking-widest text-[#4a3728]/60 mb-12">
            <Link href="#" className="hover:text-[#d4af37] transition-colors">Instagram</Link>
            <Link href="#" className="hover:text-[#d4af37] transition-colors">Facebook</Link>
            <Link href="#" className="hover:text-[#d4af37] transition-colors">LinkedIn</Link>
          </div>
          <p className="text-[10px] text-[#4a3728]/40 uppercase tracking-[0.3em]">
            © {new Date().getFullYear()} DIAMOND PASTRY • MAISON DE HAUTE PÂTISSERIE
          </p>
        </div>
      </footer>
    </main>
  );
}
