import { useState, useEffect } from "react";
import logoAsset from "@/assets/logo.asset.json";
import { whatsappLink, WA_MSG, trackWhatsApp } from "@/lib/site";

const links = [
  { href: "#beneficios",    label: "Diferenciais"   },
  { href: "#catalogo",      label: "Catálogo"        },
  { href: "#como-funciona", label: "Como funciona"   },
  { href: "#depoimentos",   label: "Depoimentos"     },
  { href: "#faq",           label: "FAQ"             },
];

export function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha menu ao pressionar Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      role="banner"
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? "border-border/60 bg-background/95 shadow-[var(--shadow-soft)] backdrop-blur-md"
          : "border-transparent bg-background/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-8">

        {/* Logo */}
        <a
          href="#top"
          aria-label="Rosa do Cairo Semijoias — Início"
          className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] rounded"
        >
          <img
            src={logoAsset.url}
            alt="Rosa do Cairo Semijoias"
            className="h-10 w-auto sm:h-12"
            loading="eager"
          />
        </a>

        {/* Navegação desktop */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegação principal">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-foreground/70 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] rounded"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA WhatsApp desktop */}
        <a
          href={whatsappLink(WA_MSG.DEFAULT)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsApp("navbar", "Navbar WhatsApp")}
          aria-label="Falar no WhatsApp com a Rosa do Cairo"
          className="hidden items-center gap-2 rounded-full bg-[var(--whatsapp)] px-5 py-2 text-sm font-medium text-white shadow-sm transition-all hover:opacity-90 hover:shadow-md sm:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--whatsapp)]"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            <path d="M12 2C6.477 2 2 6.477 2 12c0 1.76.459 3.477 1.332 4.987L2 22l5.125-1.345A9.952 9.952 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.314a8.274 8.274 0 01-4.213-1.152l-.301-.179-3.136.822.836-3.06-.197-.315A8.263 8.263 0 013.715 12C3.715 7.427 7.427 3.72 12 3.72s8.285 3.707 8.285 8.28c0 4.573-3.712 8.314-8.285 8.314z" />
          </svg>
          WhatsApp
        </a>

        {/* Botão hambúrguer mobile */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-[var(--gold)]/10 hover:text-primary lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          )}
        </button>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-border/60 bg-background/98 px-4 pb-4 backdrop-blur-md lg:hidden"
        >
          <nav aria-label="Menu mobile" className="flex flex-col gap-1 pt-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-foreground/75 transition-colors hover:bg-[var(--gold)]/10 hover:text-primary"
              >
                {l.label}
              </a>
            ))}
            <a
              href={whatsappLink(WA_MSG.DEFAULT)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => { setMenuOpen(false); trackWhatsApp("navbar_mobile", "Mobile menu WhatsApp"); }}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[var(--whatsapp)] py-3 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--whatsapp)]"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 2C6.477 2 2 6.477 2 12c0 1.76.459 3.477 1.332 4.987L2 22l5.125-1.345A9.952 9.952 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.314a8.274 8.274 0 01-4.213-1.152l-.301-.179-3.136.822.836-3.06-.197-.315A8.263 8.263 0 013.715 12C3.715 7.427 7.427 3.72 12 3.72s8.285 3.707 8.285 8.28c0 4.573-3.712 8.314-8.285 8.314z" />
              </svg>
              Falar no WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
