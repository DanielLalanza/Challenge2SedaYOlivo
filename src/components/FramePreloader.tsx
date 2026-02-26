"use client";

import { useEffect, useState, useCallback } from "react";

interface FramePreloaderProps {
    onComplete: (images: HTMLImageElement[]) => void;
}

export default function FramePreloader({ onComplete }: FramePreloaderProps) {
    const [progress, setProgress] = useState(0);
    const [error, setError] = useState<string | null>(null);
    const [done, setDone] = useState(false);

    const loadFrames = useCallback(async () => {
        try {
            const res = await fetch("/frames/manifest.json");
            if (!res.ok) {
                setError(
                    "Falta generar manifest de frames. Ejecuta: npm run predev"
                );
                return;
            }

            const paths: string[] = await res.json();
            const loaded: HTMLImageElement[] = [];
            let count = 0;

            await Promise.all(
                paths.map(
                    (src, i) =>
                        new Promise<void>((resolve) => {
                            const img = new Image();
                            img.src = src;
                            img.onload = () => {
                                loaded[i] = img;
                                count++;
                                setProgress(Math.round((count / paths.length) * 100));
                                resolve();
                            };
                            img.onerror = () => {
                                count++;
                                setProgress(Math.round((count / paths.length) * 100));
                                resolve();
                            };
                        })
                )
            );

            setDone(true);
            setTimeout(() => onComplete(loaded), 600);
        } catch {
            setError("Error al cargar los frames del hero.");
        }
    }, [onComplete]);

    useEffect(() => {
        loadFrames();
    }, [loadFrames]);

    if (error) {
        return (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-brand-deep">
                <div className="text-center p-8 max-w-md">
                    <p className="text-neon-magenta text-lg font-semibold mb-2">⚠️</p>
                    <p className="text-brand-white/80 text-sm">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div
            className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-brand-deep transition-opacity duration-600 ${done ? "opacity-0 pointer-events-none" : "opacity-100"
                }`}
        >
            <p className="font-[family-name:var(--font-heading)] text-2xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-neon-turquoise to-neon-magenta bg-clip-text text-transparent">
                Seda & Olivo
            </p>

            {/* Progress bar */}
            <div className="w-48 h-[2px] bg-brand-white/10 rounded-full overflow-hidden mb-4">
                <div
                    className="h-full bg-gradient-to-r from-neon-turquoise to-neon-magenta rounded-full transition-all duration-200"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <p className="text-sm text-brand-muted tabular-nums">{progress}%</p>
        </div>
    );
}
