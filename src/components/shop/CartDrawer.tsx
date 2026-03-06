"use client";

import { useCartStore } from "@/store/cartStore";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";

export default function CartDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const { items, updateQuantity, removeItem, getTotal, clearCart } = useCartStore();
    const total = getTotal();

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-[#4a3728]/20 backdrop-blur-sm z-[60]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 h-full w-full max-w-md bg-[#fdfaf5] shadow-2xl z-[70] flex flex-col"
                    >
                        <div className="p-6 border-b border-[#4a3728]/5 flex items-center justify-between">
                            <h2 className="text-xl font-bold serif text-[#4a3728] uppercase tracking-wider">Mon Panier</h2>
                            <button onClick={onClose} className="p-2 hover:bg-[#4a3728]/5 rounded-full transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 scroll-smooth custom-scrollbar">
                            {items.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center opacity-60">
                                    <ShoppingBag size={48} className="mb-4 stroke-[1.5]" />
                                    <p className="font-medium tracking-wide">Votre panier est vide</p>
                                    <button
                                        onClick={onClose}
                                        className="mt-6 text-sm font-bold underline underline-offset-4 decoration-[#d4af37]"
                                    >
                                        Découvrir nos créations
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {items.map((item) => (
                                        <motion.div
                                            layout
                                            key={item.id}
                                            className="flex gap-4"
                                        >
                                            <div className="w-24 h-24 rounded-xl overflow-hidden bg-white shrink-0 shadow-sm">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-1 flex flex-col justify-between py-1">
                                                <div>
                                                    <div className="flex justify-between items-start">
                                                        <h3 className="font-bold text-[#4a3728] serif">{item.name}</h3>
                                                        <button
                                                            onClick={() => removeItem(item.id)}
                                                            className="text-[#4a3728]/40 hover:text-red-500 transition-colors"
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                    <p className="text-sm font-bold text-[#d4af37] mt-1">{item.price.toFixed(2)}€</p>
                                                </div>

                                                <div className="flex items-center gap-4">
                                                    <div className="flex items-center gap-3 bg-white px-2 py-1 rounded-lg border border-[#4a3728]/10">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, -1)}
                                                            className="p-1 hover:text-[#d4af37] transition-colors"
                                                        >
                                                            <Minus size={14} />
                                                        </button>
                                                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, 1)}
                                                            className="p-1 hover:text-[#d4af37] transition-colors"
                                                        >
                                                            <Plus size={14} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {items.length > 0 && (
                            <div className="p-6 border-t border-[#4a3728]/5 bg-white">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-sm font-medium text-[#4a3728]/60 uppercase tracking-widest">Sous-total</span>
                                    <span className="text-xl font-black text-[#4a3728]">{total.toFixed(2)}€</span>
                                </div>
                                <button className="w-full gold-gradient py-4 rounded-xl text-white font-bold tracking-widest uppercase hover:opacity-90 transition-opacity shadow-lg">
                                    Commander
                                </button>
                                <p className="text-[10px] text-center text-[#4a3728]/40 mt-4 uppercase tracking-[0.2em]">
                                    Livraison gratuite à partir de 50€
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
