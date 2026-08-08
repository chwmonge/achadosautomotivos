import { Gauge, Seal, Star, Gear } from './icons';

const ITEMS = [
  {
    icon: Seal,
    title: 'Procedência garantida',
    desc: 'Todo veículo passa por revisão completa antes de ir pro pátio — sem surpresa depois da compra.',
  },
  {
    icon: Gauge,
    title: 'Abaixo da Fipe',
    desc: 'Trabalhamos com preços consistentemente abaixo da tabela Fipe, sem enrolação na negociação.',
  },
  {
    icon: Star,
    title: 'Melhor preço da região',
    desc: 'Comparamos o mercado local pra garantir que você não paga a mais por um carro que merece o valor certo.',
  },
  {
    icon: Gear,
    title: 'Atendimento personalizado',
    desc: 'Do primeiro contato até a saída com o carro, alguém acompanha você em cada etapa — sem robô, sem fila.',
  },
];

export default function WhyUs() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <span className="font-mono text-xs uppercase tracking-widest text-lime">Por que comprar com a gente</span>
      <h2 className="mt-2 max-w-xl font-display text-3xl tracking-wide text-ink md:text-4xl">
        Carro bom não devia ser um risco
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="rounded-2xl bg-bg-card p-6 ring-1 ring-line">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-lime/10 text-lime">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mb-2 font-display text-lg tracking-wide text-ink">{title}</h3>
            <p className="text-sm leading-relaxed text-ink-muted">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
