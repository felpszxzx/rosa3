import { whatsappLink, WA_MSG, trackWhatsApp } from "@/lib/site";

const steps = [
  {
    n: "01",
    title: "Você escolhe",
    desc: "Navegue pelo catálogo aqui no site ou mande uma mensagem descrevendo o que procura. Temos peças para todos os estilos e ocasiões.",
  },
  {
    n: "02",
    title: "A gente cuida",
    desc: "Nossa equipe te atende no WhatsApp com pessoas de verdade — tira dúvidas, indica a peça certa e acompanha tudo com cuidado.",
  },
  {
    n: "03",
    title: "Chega até você",
    desc: "Sua semijoia embalada com atenção e enviada para qualquer cidade do Brasil, com rastreio completo do começo ao fim.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 sm:py-28" aria-label="Como funciona a compra">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">

        {/* Cabeçalho */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-[var(--gold)]">
            Simples assim
          </span>
          <h2 className="mt-3 font-display text-3xl font-light leading-tight sm:text-5xl">
            Da escolha à sua <em className="not-italic gold-gradient-text">porta</em>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Cada etapa tem uma pessoa da nossa equipe do outro lado — não um sistema automático.
          </p>
        </div>

        {/* Steps */}
        <ol className="mt-14 grid gap-8 md:grid-cols-3" role="list">
          {steps.map((s, i) => (
            <li key={s.n} className="relative">
              <div className="h-full rounded-2xl border border-border/70 bg-card p-8 transition-all hover:border-[var(--gold)]/40 hover:shadow-[var(--shadow-soft)]">
                <div className="flex items-center gap-4">
                  <span aria-hidden="true" className="font-display text-4xl gold-gradient-text">
                    {s.n}
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 bg-border" />
                </div>
                <h3 className="mt-5 font-display text-2xl text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute right-[-1rem] top-1/2 hidden -translate-y-1/2 text-2xl text-[var(--gold)] md:block"
                >
                  →
                </span>
              )}
            </li>
          ))}
        </ol>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href={whatsappLink(WA_MSG.HOW_START)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsApp("how_it_works", "CTA como funciona")}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)] px-7 py-3.5 text-sm font-medium uppercase tracking-wider text-primary transition-all hover:bg-[var(--gold)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
          >
            Começar pelo WhatsApp →
          </a>
        </div>

      </div>
    </section>
  );
}
