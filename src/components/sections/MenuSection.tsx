"use client";

import { motion } from "framer-motion";

const categories = [
    {
        name: "Tapas Fusión",
        items: [
            {
                name: "Nigiri de Ventresca",
                desc: "Atún rojo sobre arroz de sushi, aceite de trufa negra y escamas de sal volcánica.",
                price: "18 €",
                firma: false,
            },
            {
                name: "Gyozas de Rabo de Toro",
                desc: "Empanadillas rellenas de rabo estofado al vino tinto con mojo verde.",
                price: "14 €",
                firma: false,
            },
            {
                name: "Pulpo Tataki ✦",
                desc: "Pulpo gallego sellado al soplete con ponzu de yuzu, wakame y pimentón de la Vera.",
                price: "22 €",
                firma: true,
            },
            {
                name: "Tempura de Flor de Calabacín",
                desc: "Flores rellenas de queso de cabra con miel de azahar y polvo de shiso.",
                price: "16 €",
                firma: false,
            },
        ],
    },
    {
        name: "Bento Mediterráneo",
        items: [
            {
                name: "Bento Wagyu Ibérico ✦",
                desc: "Láminas de wagyu con teriyaki de Pedro Ximénez, patata trufada y edamame.",
                price: "38 €",
                firma: true,
            },
            {
                name: "Bento Lubina del Estrecho",
                desc: "Lubina al vapor con dashi de tomate seco, verduras encurtidas y cuscús de coliflor.",
                price: "26 €",
                firma: false,
            },
            {
                name: "Bento Cordero Merino",
                desc: "Costillar con glaseado de miso blanco, granada, hummus de remolacha y arroz jazmín.",
                price: "28 €",
                firma: false,
            },
            {
                name: "Bento Vegetal Omakase",
                desc: "Selección del chef: tofu sedoso, tempura de temporada, arroz de sushi y gazpacho de cereza.",
                price: "22 €",
                firma: false,
            },
        ],
    },
    {
        name: "Cócteles & Maridajes",
        items: [
            {
                name: "Santorini Blue",
                desc: "Gin japonesa, Curaçao azul, flor de saúco, tónica artesanal y niebla de hielo seco.",
                price: "14 €",
                firma: false,
            },
            {
                name: "Dragon Sour ✦",
                desc: "Whisky ahumado, yuzu fresco, clara de huevo, sirope de shiso y amargo de cereza.",
                price: "16 €",
                firma: true,
            },
        ],
    },
    {
        name: "Postres con Giro",
        items: [
            {
                name: "Mochi de Crema Catalana",
                desc: "Mochi artesanal relleno de crema catalana caramelizada al soplete.",
                price: "10 €",
                firma: false,
            },
            {
                name: "Tiramisú de Matcha y Mascarpone",
                desc: "Capas de bizcocho empapado en matcha ceremonial con mascarpone de vainilla Bourbon.",
                price: "12 €",
                firma: false,
            },
        ],
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.08 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function MenuSection() {
    return (
        <section id="menu" className="relative py-24 md:py-32 px-6 md:px-12">
            {/* Decorative top line */}
            <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-neon-turquoise to-transparent" />

            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-neon-turquoise to-neon-magenta bg-clip-text text-transparent">
                        Nuestra Carta
                    </h2>
                    <p className="text-brand-muted text-sm md:text-base max-w-lg mx-auto">
                        Una sinfonía de sabores entre Oriente y el Mediterráneo
                    </p>
                </motion.div>

                {categories.map((cat) => (
                    <div key={cat.name} className="mb-16 last:mb-0">
                        <motion.h3
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="font-[family-name:var(--font-heading)] text-xl md:text-2xl font-bold text-neon-turquoise mb-8 tracking-wide"
                        >
                            {cat.name}
                        </motion.h3>

                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-40px" }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-4"
                        >
                            {cat.items.map((item) => (
                                <motion.article
                                    key={item.name}
                                    variants={itemVariants}
                                    className={`group relative p-6 rounded-2xl border transition-all duration-300 cursor-pointer
                    ${item.firma
                                            ? "border-neon-magenta/30 bg-white/[0.04] hover:border-neon-magenta/60 hover:shadow-[0_0_30px_rgba(255,0,229,0.15)]"
                                            : "border-white/[0.06] bg-white/[0.02] hover:border-neon-turquoise/20 hover:shadow-[0_0_20px_rgba(0,229,255,0.1)]"
                                        }
                    hover:-translate-y-1`}
                                >
                                    {item.firma && (
                                        <span className="absolute top-4 right-4 text-[10px] font-bold tracking-[0.2em] uppercase text-neon-magenta">
                                            Plato firma
                                        </span>
                                    )}
                                    <h4 className="font-[family-name:var(--font-heading)] text-lg font-bold text-brand-white mb-2">
                                        {item.name}
                                    </h4>
                                    <p className="text-sm text-brand-white/50 leading-relaxed mb-3">
                                        {item.desc}
                                    </p>
                                    <span className="font-[family-name:var(--font-heading)] text-lg font-bold bg-gradient-to-r from-neon-turquoise to-neon-gold bg-clip-text text-transparent">
                                        {item.price}
                                    </span>
                                </motion.article>
                            ))}
                        </motion.div>
                    </div>
                ))}

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mt-16"
                >
                    <a
                        href="#reservas"
                        className="inline-block px-8 py-4 text-sm font-semibold tracking-[0.2em] uppercase text-brand-white rounded-full cursor-pointer
              bg-gradient-to-r from-neon-turquoise/20 to-neon-magenta/20 border border-neon-turquoise/30
              hover:border-neon-turquoise hover:shadow-[0_0_25px_rgba(0,229,255,0.3)] transition-all duration-300"
                    >
                        Reservar mesa
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
