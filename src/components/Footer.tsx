export default function Footer() {
    return (
        <footer className="relative py-12 px-6 md:px-12 border-t border-white/[0.04]">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* Brand */}
                    <div className="text-center md:text-left">
                        <p className="font-[family-name:var(--font-heading)] text-2xl font-bold mb-1">
                            Seda{" "}
                            <span className="bg-gradient-to-r from-neon-turquoise to-neon-magenta bg-clip-text text-transparent">
                                &
                            </span>{" "}
                            Olivo
                        </p>
                        <p className="text-xs text-brand-muted">
                            Cocina fusión mediterránea-japonesa
                        </p>
                    </div>

                    {/* Social */}
                    <div className="flex gap-5">
                        {/* Instagram */}
                        <a href="#" aria-label="Instagram" className="text-brand-muted hover:text-neon-turquoise transition-colors">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                                <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                            </svg>
                        </a>
                        {/* TikTok */}
                        <a href="#" aria-label="TikTok" className="text-brand-muted hover:text-neon-magenta transition-colors">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1 0-5.78 2.92 2.92 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.57 6.33 6.33 0 0 0 9.37 22a6.33 6.33 0 0 0 6.38-6.22V9.4a8.16 8.16 0 0 0 3.84.96V7.1a4.85 4.85 0 0 1 0-.41z" />
                            </svg>
                        </a>
                        {/* Google Maps */}
                        <a href="#" aria-label="Google Maps" className="text-brand-muted hover:text-neon-gold transition-colors">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                            </svg>
                        </a>
                    </div>

                    {/* Legal */}
                    <div className="text-center md:text-right text-xs text-brand-muted/40 space-y-1">
                        <p>Calle Fusión 42 · 28001 Madrid</p>
                        <p>© 2026 Seda & Olivo. Todos los derechos reservados.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
