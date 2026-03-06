"use client";

import { ShoppingBag, Search, Menu } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export default function Navbar({ onOpenCart }: { onOpenCart: () => void }) {
    const items = useCartStore((state) => state.items);
    const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 soft-blur border-b border-[#4a3728]/5 px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <button className="lg:hidden text-[#4a3728]">
                        <Menu size={24} />
                    </button>
                    <div className="hidden lg:flex items-center gap-6 text-sm font-medium uppercase tracking-widest">
                        <Link href="/" className="hover:text-[#d4af37] transition-colors">Accueil</Link>
                        <Link href="/catalogue" className="hover:text-[#d4af37] transition-colors">Catalogue</Link>
                        <Link href="/notre-histoire" className="hover:text-[#d4af37] transition-colors">Notre Histoire</Link>
                    </div>
                </div>

                <Link href="/" className="absolute left-1/2 -translate-x-1/2">
                    <h1 className="text-2xl lg:text-3xl font-black serif tracking-tighter text-[#4a3728]">
                        DIAMOND<span className="text-[#d4af37]">PASTRY</span>
                    </h1>
                </Link>

                <div className="flex items-center gap-6">
                    <button className="hidden sm:block text-[#4a3728] hover:text-[#d4af37] transition-colors">
                        <Search size={22} />
                    </button>
                    <button
                        onClick={onOpenCart}
                        className="flex items-center gap-2 group relative"
                    >
                        <ShoppingBag size={22} className="text-[#4a3728] group-hover:text-[#d4af37] transition-colors" />
                        <AnimatePresence>
                            {itemCount > 0 && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    exit={{ scale: 0 }}
                                    className="absolute -top-2 -right-2 bg-[#d4af37] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                                >
                                    {itemCount}
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </button>
                </div>
            </div>
        </nav>
    );
}
