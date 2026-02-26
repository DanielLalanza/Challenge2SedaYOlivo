"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
    {
        q: "¿Tenéis opciones para alérgenos o intolerancias?",
        a: "Sí. Todos nuestros platos indican los alérgenos. Además, adaptamos cualquier plato a celiaquía, intolerancia a la lactosa, frutos secos, etc. Indícalo al reservar o avisa a tu camarero.",
    },
    {
        q: "¿Se pueden hacer reservas para grupos grandes?",
        a: "Hasta 12 personas online. Para grupos mayores o eventos privados, contáctanos por teléfono o WhatsApp y diseñamos un menú a medida.",
    },
    {
        q: "¿Hacéis celebraciones de cumpleaños?",
        a: "¡Por supuesto! Decoración especial, tarta personalizada y brindis de bienvenida. Cuéntanos los detalles al reservar.",
    },
    {
        q: "¿Puedo modificar o cancelar mi reserva?",
        a: "Puedes modificar hasta 4 horas antes. Para cancelaciones, te pedimos al menos 24 horas de antelación para que podamos ofrecer la mesa a otros comensales.",
    },
    {
        q: "¿Hay parking o transporte cerca?",
        a: "Estamos a 3 minutos del Metro Retiro (L2) y Serrano (L4). Parking público APK2 a 100m con tarifa reducida para clientes.",
    },
    {
        q: "¿Cuál es el código de vestimenta?",
        a: "Smart casual. Queremos que te sientas cómodo pero que la ocasión se sienta especial. No se requiere chaqueta ni corbata.",
    },
    {
        q: "¿El menú cambia?",
        a: "Nuestra carta base rota cada temporada. Además, cada semana el chef propone 2-3 platos efímeros basados en producto de mercado.",
    },
];

export default function FaqSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="relative py-24 md:py-32 px-6 md:px-12 bg-brand-darker">
            <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-neon-magenta to-transparent" />

            <div className="max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-neon-turquoise to-neon-magenta bg-clip-text text-transparent">
                        Preguntas Frecuentes
                    </h2>
                </motion.div>

                <div className="space-y-3">
                    {faqs.map((faq, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 }}
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="w-full text-left p-5 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:border-neon-turquoise/20 transition-colors cursor-pointer group"
                                aria-expanded={openIndex === i}
                            >
                                <div className="flex justify-between items-center gap-4">
                                    <span className="text-sm md:text-base font-medium text-brand-white group-hover:text-neon-turquoise transition-colors">
                                        {faq.q}
                                    </span>
                                    <span
                                        className={`text-neon-turquoise text-lg shrink-0 transition-transform duration-300 ${openIndex === i ? "rotate-45" : ""
                                            }`}
                                    >
                                        +
                                    </span>
                                </div>

                                <AnimatePresence>
                                    {openIndex === i && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="text-sm text-brand-muted leading-relaxed pt-4">
                                                {faq.a}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
