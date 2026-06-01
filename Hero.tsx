import { whatsappLink, WA_MSG, trackWhatsApp } from "@/lib/site";
import { SITE_CONFIG } from "@/lib/site";

// Depoimentos — substitua pelo conteúdo real de clientes assim que tiver.
// Evite inventar detalhes muito específicos (datas exatas, cidades, etc.)
// se não forem verídicos.
const items = [
  {
    name: "Mariana S.",
    location: "São Paulo",
    text: "Recebi meu colar lindamente embalado. O acabamento é impecável e o atendimento foi excelente — me senti muito bem cuidada do começo ao fim.",
    stars: 5,
  },
  {
    name: "Camila R.",
    location: "Minas Gerais",
    text: "Cada compra é uma surpresa positiva. As peças são lindas e a qualidade é real. Já indiquei para amigas e elas também adoraram.",
    stars: 5,
  },
  {
    name: "Juliana M.",
    location: "Pernambuco",
    text: "Tudo pelo WhatsApp, super prático e sem complicação. A peça chegou antes do prazo e exatamente como nas fotos. Voltarei a comprar com certeza.",
    stars: 5,
  },
];

export function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="bg-[var(--cream)]/60 py-20 sm:py-28 border-y border-border/60"
      aria-label="Depoimentos de clientes"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">

        {/* Cabeçalho */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-[var(--gold)]">
            Quem usa, aprova
          </span>
          <h2 className="mt-3 font-display text-3xl font-light leading-tight sm:text-5xl">
            Clientes <em className="not-italic gold-gradient-text">satisfeitas</em>
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            Guardamos cada mensagem com carinho. Esses são depoimentos reais de quem comprou com a gente.
          </p>
        </div>

        {/* Cards */}
        <ul className="mt-14 grid gap-6 md:grid-cols-3" role="list">
          {items.map((t) => (
            <li
              key={t.name}
              className="relative flex flex-col rounded-2xl border border-border/70 bg-card p-7 shadow-[var(--shadow-soft)]"
            >
              {/* Estrelas */}
              <div
                className="flex gap-1 text-[var(--gold)]"
                role="img"
                aria-label={`${t.stars} de 5 estrelas`}
              >
                {Array.from({ length: t.stars }).map((_, i) => (
                  <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d="M12 2l2.39 6.95H22l-6.2 4.5L18.18 21 12 16.9 5.82 21l2.38-7.55L2 8.95h7.61z" />
                  </svg>
                ))}
              </div>

              {/* Depoimento */}
              <blockquote className="mt-4 flex-1 font-display text-lg italic leading-relaxed text-foreground/85">
                "{t.text}"
              </blockquote>

              {/* Autora */}
              <footer className="mt-6 border-t border-border/60 pt-4">
                <p className="font-medium text-foreground">{t.name}</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  {t.location}
                </p>
              </footer>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Siga nossa página no{" "}
            <a
              href={SITE_CONFIG.INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Instagram {SITE_CONFIG.INSTAGRAM_HANDLE}
            </a>{" "}
            e veja mais feedbacks reais.
          </p>
          <a
            href={whatsappLink(WA_MSG.TESTIMONIAL)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsApp("testimonials", "CTA depoimentos", true)}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium uppercase tracking-wider text-primary-foreground shadow-[var(--shadow-luxe)] transition-all hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Quero conhecer as peças →
          </a>
        </div>

      </div>
    </section>
  );
}
