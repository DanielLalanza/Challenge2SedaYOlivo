"use client";

import { useEffect, useRef, useState, useCallback } from "react";

/**
 * CameraScroll — Canvas-based scrollytelling hero.
 *
 * Renders a sequence of preloaded frames synced to scroll position.
 * Uses requestAnimationFrame + refs for zero re-renders on scroll.
 */

interface CameraScrollProps {
    images: HTMLImageElement[];
}

export default function CameraScroll({ images }: CameraScrollProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const frameIndexRef = useRef(0);
    const rafRef = useRef<number | null>(null);
    const [scrollProgress, setScrollProgress] = useState(0);

    /* ── Draw a single frame (contain mode) ── */
    const drawFrame = useCallback(
        (index: number) => {
            const canvas = canvasRef.current;
            const ctx = canvas?.getContext("2d");
            const img = images[index];
            if (!canvas || !ctx || !img) return;

            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = canvas.clientWidth;
            const h = canvas.clientHeight;

            if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
                canvas.width = w * dpr;
                canvas.height = h * dpr;
                ctx.scale(dpr, dpr);
            }

            ctx.clearRect(0, 0, w, h);

            // Contain: fit image inside canvas preserving aspect ratio
            const imgRatio = img.naturalWidth / img.naturalHeight;
            const canvasRatio = w / h;
            let dw: number, dh: number, dx: number, dy: number;

            if (imgRatio > canvasRatio) {
                dw = w;
                dh = w / imgRatio;
                dx = 0;
                dy = (h - dh) / 2;
            } else {
                dh = h;
                dw = h * imgRatio;
                dx = (w - dw) / 2;
                dy = 0;
            }
            ctx.drawImage(img, dx, dy, dw, dh);
        },
        [images]
    );

    /* ── Scroll handler (passive, minimal work) ── */
    useEffect(() => {
        const container = containerRef.current;
        if (!container || images.length === 0) return;

        const handleScroll = () => {
            const rect = container.getBoundingClientRect();
            const scrollable = container.offsetHeight - window.innerHeight;
            const rawProgress = -rect.top / scrollable;
            const progress = Math.min(Math.max(rawProgress, 0), 1);

            setScrollProgress(progress);

            const newIndex = Math.min(
                Math.floor(progress * images.length),
                images.length - 1
            );

            if (newIndex !== frameIndexRef.current) {
                frameIndexRef.current = newIndex;
                if (rafRef.current) cancelAnimationFrame(rafRef.current);
                rafRef.current = requestAnimationFrame(() => drawFrame(newIndex));
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", () => drawFrame(frameIndexRef.current));

        // Draw first frame
        drawFrame(0);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [images, drawFrame]);

    return (
        <div ref={containerRef} style={{ height: "380vh" }} className="relative">
            {/* Sticky canvas */}
            <canvas
                ref={canvasRef}
                className="sticky top-0 left-0 w-full h-screen"
                aria-hidden="true"
            />

            {/* ── Overlay narratives ── */}
            <div className="absolute inset-0 pointer-events-none">
                {/* 0–15%: Brand intro */}
                <div
                    className="fixed inset-0 flex flex-col items-center justify-center text-center transition-all duration-700 ease-out pointer-events-auto"
                    style={{
                        opacity: scrollProgress < 0.15 ? 1 - scrollProgress * 5 : 0,
                        transform: `translateY(${scrollProgress * -60}px)`,
                        filter: `blur(${scrollProgress > 0.12 ? (scrollProgress - 0.12) * 80 : 0}px)`,
                        visibility: scrollProgress < 0.2 ? "visible" : "hidden",
                    }}
                >
                    <p className="text-sm md:text-base tracking-[0.4em] uppercase text-neon-turquoise mb-4 font-light">
                        Seda & Olivo
                    </p>
                    <h1 className="font-[family-name:var(--font-heading)] text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 bg-gradient-to-br from-brand-white via-neon-cyan-soft to-neon-pink-soft bg-clip-text text-transparent">
                        Donde el Sol se encuentra
                        <br />
                        con el Dragón
                    </h1>
                    <a
                        href="#menu"
                        className="text-xs tracking-[0.3em] uppercase text-brand-muted hover:text-neon-turquoise transition-colors underline underline-offset-4"
                    >
                        Explorar menú ↓
                    </a>
                </div>

                {/* 25–45%: Concepto fusión */}
                <div
                    className="fixed inset-0 flex flex-col items-center justify-center text-center px-6 transition-all duration-700 ease-out"
                    style={{
                        opacity:
                            scrollProgress >= 0.2 && scrollProgress <= 0.5
                                ? Math.min(
                                    (scrollProgress - 0.2) * 10,
                                    1 - (scrollProgress - 0.4) * 10
                                )
                                : 0,
                        transform: `translateY(${scrollProgress < 0.35 ? (0.35 - scrollProgress) * 40 : (scrollProgress - 0.35) * -40}px)`,
                        visibility:
                            scrollProgress >= 0.15 && scrollProgress <= 0.55
                                ? "visible"
                                : "hidden",
                    }}
                >
                    <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-4xl lg:text-5xl font-bold mb-4 text-brand-white">
                        Tapas para compartir.
                        <br />
                        Técnica japonesa. Alma mediterránea.
                    </h2>
                    <p className="text-sm md:text-lg text-brand-muted max-w-xl">
                        Sabores limpios, contrastes precisos, ambiente eléctrico.
                    </p>
                </div>

                {/* 55–75%: Experiencia */}
                <div
                    className="fixed inset-0 flex flex-col items-center justify-center text-center px-6 transition-all duration-700 ease-out"
                    style={{
                        opacity:
                            scrollProgress >= 0.5 && scrollProgress <= 0.8
                                ? Math.min(
                                    (scrollProgress - 0.5) * 10,
                                    1 - (scrollProgress - 0.7) * 10
                                )
                                : 0,
                        transform: `translateY(${scrollProgress < 0.65 ? (0.65 - scrollProgress) * 40 : (scrollProgress - 0.65) * -40}px)`,
                        visibility:
                            scrollProgress >= 0.45 && scrollProgress <= 0.85
                                ? "visible"
                                : "hidden",
                    }}
                >
                    <h2 className="font-[family-name:var(--font-heading)] text-2xl md:text-4xl lg:text-5xl font-bold mb-4 text-brand-white">
                        De cita a celebración:
                        <br />
                        un lugar para venir con ganas.
                    </h2>
                    <p className="text-sm md:text-lg text-brand-muted max-w-xl">
                        Cócteles, luz azul, neón magenta y platos firma.
                    </p>
                </div>

                {/* 85–100%: CTA de conversión */}
                <div
                    className="fixed inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-auto transition-all duration-700 ease-out"
                    style={{
                        opacity: scrollProgress >= 0.8 ? (scrollProgress - 0.8) * 5 : 0,
                        transform: `translateY(${scrollProgress < 0.85 ? 20 : 0}px)`,
                        visibility: scrollProgress >= 0.75 ? "visible" : "hidden",
                    }}
                >
                    <div className="flex flex-col sm:flex-row gap-4">
                        <a
                            href="#reservas"
                            className="relative px-8 py-4 text-sm font-semibold tracking-[0.2em] uppercase text-brand-white rounded-full cursor-pointer overflow-hidden z-10
                before:absolute before:inset-[-3px] before:rounded-full before:bg-gradient-to-r before:from-neon-turquoise before:via-neon-magenta before:to-neon-gold before:bg-[length:300%_300%] before:animate-[gradient-shift_4s_linear_infinite] before:z-[-2]
                after:absolute after:inset-[2px] after:rounded-full after:bg-brand-deep after:z-[-1] hover:after:opacity-0 after:transition-opacity after:duration-400
                animate-[glow-pulse_3s_ease-in-out_infinite] hover:scale-105 transition-transform"
                        >
                            Reservar mesa
                        </a>
                        <a
                            href="#menu"
                            className="px-8 py-4 text-sm font-semibold tracking-[0.2em] uppercase text-brand-muted border border-brand-muted/30 rounded-full hover:text-brand-white hover:border-neon-turquoise transition-colors cursor-pointer"
                        >
                            Ver carta
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
