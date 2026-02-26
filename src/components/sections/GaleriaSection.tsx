"use client";

import { motion } from "framer-motion";

const galleryImages = [
    { src: "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=800&q=80", alt: "Plato fusión japonés-mediterráneo", caption: "Fusión Artesanal" },
    { src: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=800&q=80", alt: "Bento box con ingredientes mediterráneos", caption: "Bento Signature" },
    { src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80", alt: "Interior del restaurante con neón", caption: "Ambiente Neón" },
    { src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=80", alt: "Cóctel signature turquesa", caption: "Cóctel Santorini" },
    { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80", alt: "Barra de cócteles con iluminación", caption: "La Barra" },
    { src: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80", alt: "Plato de fusión con presentación artística", caption: "Arte en Plato" },
];

export default function GaleriaSection() {
    return (
        <section id="galeria" className="relative py-24 md:py-32 px-6 md:px-12">
            <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-neon-turquoise to-transparent" />

            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-neon-turquoise to-neon-magenta bg-clip-text text-transparent">
                        Experiencia Visual
                    </h2>
                    <p className="text-brand-muted text-sm md:text-base">
                        Cada plato es una obra de arte, cada rincón una escena
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {galleryImages.map((img, i) => (
                        <motion.figure
                            key={img.caption}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
                        >
                            <img
                                src={img.src}
                                alt={img.alt}
                                loading="lazy"
                                className="w-full h-full object-cover transition-all duration-600 ease-out group-hover:scale-[1.08] group-hover:brightness-[1.15]"
                            />
                            {/* Caption */}
                            <figcaption className="absolute bottom-0 inset-x-0 p-4 font-[family-name:var(--font-heading)] text-sm font-bold text-brand-white bg-gradient-to-t from-brand-deep/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                                {img.caption}
                            </figcaption>
                            {/* Neon border */}
                            <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-neon-turquoise/60 group-hover:shadow-[inset_0_0_30px_rgba(0,229,255,0.1)] transition-all duration-400 pointer-events-none" />
                        </motion.figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
