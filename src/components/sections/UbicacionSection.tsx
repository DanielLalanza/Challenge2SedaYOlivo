"use client";

import { motion } from "framer-motion";

export default function UbicacionSection() {
    return (
        <section id="ubicacion" className="relative py-24 md:py-32 px-6 md:px-12">
            <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-neon-turquoise to-transparent" />

            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-neon-turquoise to-neon-magenta bg-clip-text text-transparent">
                        Encuéntranos
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Address */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0 }}
                        className="text-center p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02]"
                    >
                        <div className="text-neon-turquoise mb-4">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="mx-auto">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                            </svg>
                        </div>
                        <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-brand-white mb-2">Dirección</h3>
                        <p className="text-sm text-brand-muted leading-relaxed">
                            Calle Fusión 42<br />
                            28001 Madrid
                        </p>
                        <p className="text-xs text-brand-muted/60 mt-3">
                            Metro: Retiro (L2) · Serrano (L4)
                        </p>
                    </motion.div>

                    {/* Hours */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-center p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02]"
                    >
                        <div className="text-neon-turquoise mb-4">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="mx-auto">
                                <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                            </svg>
                        </div>
                        <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-brand-white mb-2">Horarios</h3>
                        <div className="text-sm text-brand-muted space-y-1">
                            <p>Mar – Sáb: 13:00 – 16:00</p>
                            <p>Mar – Sáb: 20:00 – 00:00</p>
                            <p>Dom: 13:00 – 17:00</p>
                            <p className="text-brand-muted/50">Lunes cerrado</p>
                        </div>
                    </motion.div>

                    {/* Contact */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-center p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02]"
                    >
                        <div className="text-neon-turquoise mb-4">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="mx-auto">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                            </svg>
                        </div>
                        <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-brand-white mb-2">Contacto</h3>
                        <div className="text-sm text-brand-muted space-y-1">
                            <p>+34 912 345 678</p>
                            <p>WhatsApp: +34 612 345 678</p>
                            <p className="text-neon-turquoise">hola@sedayolivo.es</p>
                        </div>
                    </motion.div>
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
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
