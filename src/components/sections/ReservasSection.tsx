"use client";

import { motion } from "framer-motion";

export default function ReservasSection() {
    return (
        <section id="reservas" className="relative py-24 md:py-32 px-6 md:px-12 bg-brand-darker">
            <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-neon-magenta to-transparent" />

            <div className="max-w-xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-neon-turquoise to-neon-magenta bg-clip-text text-transparent">
                        Reserva tu Mesa
                    </h2>
                    <p className="text-brand-muted text-sm">
                        Confirmación rápida · Cuéntanos tus preferencias
                    </p>
                </motion.div>

                <motion.form
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="space-y-6"
                    onSubmit={(e) => e.preventDefault()}
                >
                    {/* Name */}
                    <div className="group relative">
                        <input
                            type="text"
                            id="res-nombre"
                            required
                            placeholder=" "
                            autoComplete="name"
                            className="peer w-full px-0 py-4 bg-transparent border-b-2 border-brand-white/15 text-brand-white text-base outline-none transition-colors
                focus:border-transparent hover:border-brand-white/30
                valid:not(:placeholder-shown):border-transparent"
                        />
                        <label
                            htmlFor="res-nombre"
                            className="absolute top-4 left-0 text-brand-muted text-sm pointer-events-none transition-all duration-300
                peer-focus:top-[-0.5rem] peer-focus:text-xs peer-focus:text-neon-turquoise peer-focus:tracking-wider
                peer-not-placeholder-shown:top-[-0.5rem] peer-not-placeholder-shown:text-xs
                peer-valid:peer-not-placeholder-shown:text-valid-green"
                        >
                            Nombre completo
                        </label>
                        <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-gradient-to-r from-neon-turquoise to-neon-magenta transition-all duration-400
              peer-focus:left-0 peer-focus:w-full
              peer-valid:peer-not-placeholder-shown:left-0 peer-valid:peer-not-placeholder-shown:w-full peer-valid:peer-not-placeholder-shown:from-valid-green peer-valid:peer-not-placeholder-shown:to-neon-turquoise" />
                    </div>

                    {/* Date */}
                    <div className="group relative">
                        <input
                            type="date"
                            id="res-fecha"
                            required
                            className="peer w-full px-0 py-4 bg-transparent border-b-2 border-brand-white/15 text-brand-white text-base outline-none transition-colors
                focus:border-transparent hover:border-brand-white/30
                valid:not(:placeholder-shown):border-transparent
                [color-scheme:dark]"
                        />
                        <label
                            htmlFor="res-fecha"
                            className="absolute top-[-0.5rem] left-0 text-xs text-brand-muted tracking-wider pointer-events-none transition-all duration-300
                peer-focus:text-neon-turquoise
                peer-valid:text-valid-green"
                        >
                            Fecha de reserva
                        </label>
                        <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-gradient-to-r from-neon-turquoise to-neon-magenta transition-all duration-400
              peer-focus:left-0 peer-focus:w-full
              peer-valid:left-0 peer-valid:w-full peer-valid:from-valid-green peer-valid:to-neon-turquoise" />
                    </div>

                    {/* Time */}
                    <div className="group relative">
                        <select
                            id="res-hora"
                            required
                            defaultValue=""
                            className="peer w-full px-0 py-4 bg-transparent border-b-2 border-brand-white/15 text-brand-white text-base outline-none transition-colors appearance-none cursor-pointer
                focus:border-transparent hover:border-brand-white/30
                invalid:text-brand-muted"
                        >
                            <option value="" disabled className="bg-brand-deep text-brand-muted">Hora</option>
                            {["13:00", "13:30", "14:00", "14:30", "20:00", "20:30", "21:00", "21:30", "22:00", "22:30"].map(h => (
                                <option key={h} value={h} className="bg-brand-deep text-brand-white">{h}</option>
                            ))}
                        </select>
                        <label
                            htmlFor="res-hora"
                            className="absolute top-[-0.5rem] left-0 text-xs text-brand-muted tracking-wider pointer-events-none
                peer-focus:text-neon-turquoise peer-valid:text-valid-green"
                        >
                            Hora
                        </label>
                        <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-gradient-to-r from-neon-turquoise to-neon-magenta transition-all duration-400
              peer-focus:left-0 peer-focus:w-full" />
                    </div>

                    {/* People */}
                    <div className="group relative">
                        <input
                            type="number"
                            id="res-personas"
                            required
                            min={1}
                            max={20}
                            placeholder=" "
                            className="peer w-full px-0 py-4 bg-transparent border-b-2 border-brand-white/15 text-brand-white text-base outline-none transition-colors
                focus:border-transparent hover:border-brand-white/30
                valid:not(:placeholder-shown):border-transparent"
                        />
                        <label
                            htmlFor="res-personas"
                            className="absolute top-4 left-0 text-brand-muted text-sm pointer-events-none transition-all duration-300
                peer-focus:top-[-0.5rem] peer-focus:text-xs peer-focus:text-neon-turquoise peer-focus:tracking-wider
                peer-not-placeholder-shown:top-[-0.5rem] peer-not-placeholder-shown:text-xs
                peer-valid:peer-not-placeholder-shown:text-valid-green"
                        >
                            Número de personas
                        </label>
                        <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-gradient-to-r from-neon-turquoise to-neon-magenta transition-all duration-400
              peer-focus:left-0 peer-focus:w-full
              peer-valid:peer-not-placeholder-shown:left-0 peer-valid:peer-not-placeholder-shown:w-full peer-valid:peer-not-placeholder-shown:from-valid-green peer-valid:peer-not-placeholder-shown:to-neon-turquoise" />
                    </div>

                    {/* Preferences (optional) */}
                    <div className="group relative">
                        <textarea
                            id="res-pref"
                            rows={2}
                            placeholder=" "
                            className="peer w-full px-0 py-4 bg-transparent border-b-2 border-brand-white/15 text-brand-white text-base outline-none resize-none transition-colors
                focus:border-transparent hover:border-brand-white/30"
                        />
                        <label
                            htmlFor="res-pref"
                            className="absolute top-4 left-0 text-brand-muted text-sm pointer-events-none transition-all duration-300
                peer-focus:top-[-0.5rem] peer-focus:text-xs peer-focus:text-neon-turquoise peer-focus:tracking-wider
                peer-not-placeholder-shown:top-[-0.5rem] peer-not-placeholder-shown:text-xs"
                        >
                            Alergias / Preferencias (opcional)
                        </label>
                        <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-gradient-to-r from-neon-turquoise to-neon-magenta transition-all duration-400
              peer-focus:left-0 peer-focus:w-full" />
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                        <button
                            type="submit"
                            className="flex-1 relative px-8 py-4 text-sm font-semibold tracking-[0.2em] uppercase text-brand-white rounded-full cursor-pointer overflow-hidden z-10
                before:absolute before:inset-[-3px] before:rounded-full before:bg-gradient-to-r before:from-neon-turquoise before:via-neon-magenta before:to-neon-gold before:bg-[length:300%_300%] before:animate-[gradient-shift_4s_linear_infinite] before:z-[-2]
                after:absolute after:inset-[2px] after:rounded-full after:bg-brand-darker after:z-[-1] hover:after:opacity-0 after:transition-opacity after:duration-400
                animate-[glow-pulse_3s_ease-in-out_infinite] hover:scale-[1.03] transition-transform"
                        >
                            Confirmar reserva
                        </button>
                        <a
                            href="#ubicacion"
                            className="flex-1 text-center px-8 py-4 text-sm font-semibold tracking-[0.2em] uppercase text-brand-muted border border-brand-muted/30 rounded-full hover:text-brand-white hover:border-neon-turquoise transition-colors cursor-pointer"
                        >
                            Ver ubicación
                        </a>
                    </div>
                </motion.form>
            </div>
        </section>
    );
}
