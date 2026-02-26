"use client";

import { useState } from "react";
import FramePreloader from "@/components/FramePreloader";
import CameraScroll from "@/components/CameraScroll";
import MenuSection from "@/components/sections/MenuSection";
import ExperienciaSection from "@/components/sections/ExperienciaSection";
import GaleriaSection from "@/components/sections/GaleriaSection";
import ReservasSection from "@/components/sections/ReservasSection";
import UbicacionSection from "@/components/sections/UbicacionSection";
import FaqSection from "@/components/sections/FaqSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [images, setImages] = useState<HTMLImageElement[] | null>(null);

  return (
    <>
      {/* Preloader */}
      {!images && <FramePreloader onComplete={(imgs) => setImages(imgs)} />}

      {/* Sticky nav (appears after load) */}
      {images && (
        <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-4 bg-gradient-to-b from-brand-deep/95 to-transparent backdrop-blur-md">
          <a
            href="#"
            className="font-[family-name:var(--font-heading)] text-lg font-bold text-brand-white"
          >
            Seda{" "}
            <span className="bg-gradient-to-r from-neon-turquoise to-neon-magenta bg-clip-text text-transparent">
              &
            </span>{" "}
            Olivo
          </a>
          <div className="flex items-center gap-6">
            <a href="#menu" className="hidden md:inline-block text-xs tracking-[0.2em] uppercase text-brand-white/60 hover:text-brand-white transition-colors">
              Menú
            </a>
            <a href="#galeria" className="hidden md:inline-block text-xs tracking-[0.2em] uppercase text-brand-white/60 hover:text-brand-white transition-colors">
              Galería
            </a>
            <a
              href="#reservas"
              className="text-xs tracking-[0.15em] uppercase font-semibold px-5 py-2 rounded-full border border-neon-turquoise/40 text-neon-turquoise hover:bg-neon-turquoise/10 transition-colors cursor-pointer"
            >
              Reservar
            </a>
          </div>
        </nav>
      )}

      {/* Hero scrollytelling */}
      {images && <CameraScroll images={images} />}

      {/* ── Sections ── */}
      <main>
        <MenuSection />
        <ExperienciaSection />
        <GaleriaSection />
        <ReservasSection />
        <UbicacionSection />
        <FaqSection />
      </main>

      <Footer />
    </>
  );
}
