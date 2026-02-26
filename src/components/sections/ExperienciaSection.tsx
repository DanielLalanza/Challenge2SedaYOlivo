"use client";

import { motion } from "framer-motion";

const pillars = [
    {
        icon: (
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
            </svg>
        ),
        title: "Fusión con propósito",
        desc: "Cada plato nace del diálogo entre dos culturas. No mezclamos por capricho: encontramos la intersección perfecta.",
    },
    {
        icon: (
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
        ),
        title: "Ambiente inmersivo",
        desc: "Luz azul y neón magenta. Arcos de Santorini y papel japonés. Un espacio diseñado para despertar los sentidos.",
    },
    {
        icon: (
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
        title: "Platos para compartir",
        desc: "Tapas, bentos y cócteles pensados para poner en el centro de la mesa. Aquí las conversaciones fluyen.",
    },
];

export default function ExperienciaSection() {
    return (
        <section id="experiencia" className="relative py-24 md:py-32 px-6 md:px-12 bg-brand-darker">
            <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-neon-magenta to-transparent" />

            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <p className="text-sm tracking-[0.3em] uppercase text-neon-magenta mb-4">
                        La experiencia
                    </p>
                    <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-5xl font-bold text-brand-white mb-4">
                        Tokio de noche +<br />Santorini al atardecer
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {pillars.map((p, i) => (
                        <motion.div
                            key={p.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.15 }}
                            className="text-center p-8 rounded-3xl border border-white/[0.06] bg-white/[0.02] hover:border-neon-turquoise/20 hover:shadow-[0_0_25px_rgba(0,229,255,0.08)] transition-all duration-300"
                        >
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-turquoise/10 to-neon-magenta/10 text-neon-turquoise mb-6">
                                {p.icon}
                            </div>
                            <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-brand-white mb-3">
                                {p.title}
                            </h3>
                            <p className="text-sm text-brand-muted leading-relaxed">
                                {p.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
