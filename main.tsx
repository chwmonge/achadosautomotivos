const WHATSAPP_NUMBER = '5531997252533';

export default function CTASection() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
      <div className="flex flex-col items-center gap-6 rounded-[28px] bg-bg-panel px-6 py-16 text-center ring-1 ring-line">
        <h2 className="max-w-2xl font-display text-3xl leading-tight tracking-wide text-ink md:text-5xl">
          Achou o carro? Fala com a gente agora pelo WhatsApp
        </h2>
        <p className="max-w-md text-sm text-ink-muted">
          Resposta rápida, sem enrolação. Tira suas dúvidas e agenda uma visita ao pátio.
        </p>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-lime px-8 py-4 text-sm font-semibold text-bg transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Chamar no WhatsApp
        </a>
      </div>
    </section>
  );
}
