"use client";

import { useCartStore } from "@/store/cartStore";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import Image from "next/image";

export default function ProductCard({ product }: { product: any }) {
    const addItem = useCartStore((state) => state.addItem);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group"
        >
            <div className="relative aspect-square overflow-hidden rounded-2xl mb-4 bg-white hover-lift premium-shadow">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <button
                    onClick={() => addItem(product)}
                    className="absolute bottom-4 right-4 bg-white/90 soft-blur p-3 rounded-full shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-[#d4af37] hover:text-white"
                >
                    <Plus size={20} />
                </button>
            </div>

            <div className="px-2">
                <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-bold serif text-[#4a3728]">{product.name}</h3>
                    <span className="text-sm font-bold text-[#d4af37]">{product.price.toFixed(2)}€</span>
                </div>
                <p className="text-sm text-[#4a3728]/60 line-clamp-2 leading-relaxed">
                    {product.description}
                </p>
            </div>
        </motion.div>
    );
}
