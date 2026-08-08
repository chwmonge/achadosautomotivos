import { useState } from 'react';
import { motionSafe } from '../utils/motion';
import type { Car } from '../types';
import { resolveImageUrl } from '../api/client';
import { ChevronLeft, ChevronRight, Gauge, Gear } from './icons';
import CarBackdrop from './CarBackdrop';
import { formatKm, formatPrice } from '../utils/format';

interface Props {
  cars: Car[];
}

export default function HeroCarousel({ cars }: Props) {
  const [index, setIndex] = useState(0);

  if (!cars.length) {
    return (
      <div className="flex h-[420px] items-center justify-center rounded-[28px] bg-bg-panel text-ink-muted">
        Nenhum veículo em destaque cadastrado ainda. Adicione pelo painel admin.
      </div>
    );
  }

  const car = cars[index % cars.length];
  const goNext = () => setIndex((i) => (i + 1) % cars.length);
  const goPrev = () => setIndex((i) => (i - 1 + cars.length) % cars.length);

  function handleDragEnd(e: React.TouchEvent<HTMLDivElement>, startX: number) {
    const endX = e.changedTouches[0].clientX;
    const delta = endX - startX;
    if (delta > 50) goPrev();
    else if (delta < -50) goNext();
  }

  let touchStartX = 0;

  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[220px_1fr_260px]">
      {/* Coluna esquerda: dados dinâmicos do veículo */}
      <div className="order-2 flex flex-row justify-between gap-6 lg:order-1 lg:flex-col lg:justify-start lg:gap-10">
        <div>
          <div className="mb-2 flex items-center gap-2 text-ink-muted">
            <Gear className="h-4 w-4" />
            <span className="font-mono text-xs uppercase tracking-widest">Câmbio</span>
          </div>
          <p className="font-display text-3xl text-ink md:text-4xl">{car.transmission}</p>
        </div>
        <div>
          <div className="mb-2 flex items-center gap-2 text-ink-muted">
            <Gauge className="h-4 w-4" />
            <span className="font-mono text-xs uppercase tracking-widest">KM rodados</span>
          </div>
          <p className="font-display text-3xl text-ink md:text-4xl">{formatKm(car.km) || '—'}</p>
        </div>
      </div>

      {/* Centro: headline + imagem + navegação */}
      <div className="order-1 lg:order-2">
        <h1 className="mb-6 text-center font-display text-4xl leading-none tracking-wide text-ink md:text-6xl">
          {car.brand} {car.model}
        </h1>

        <div className="relative">
          <div
            className="h-[280px] md:h-[380px]"
            onTouchStart={(e) => { touchStartX = e.touches[0].clientX; }}
            onTouchEnd={(e) => handleDragEnd(e, touchStartX)}
          >
            <CarBackdrop>
              {car.image_url ? (
                <img
                  src={resolveImageUrl(car.image_url) ?? ''}
                  alt={`${car.brand} ${car.model}`}
                  className={`max-h-full max-w-full object-contain ${motionSafe('transition-opacity duration-300')}`}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm text-ink-muted">
                  Sem imagem cadastrada
                </div>
              )}
            </CarBackdrop>
          </div>

          {cars.length > 1 && (
            <>
              <button
                onClick={goPrev}
                aria-label="Veículo anterior"
                className="absolute left-1 top-1/2 -translate-y-1/2 rounded-full bg-bg-card/90 p-2.5 text-ink ring-1 ring-line transition-colors hover:bg-lime hover:text-bg md:-left-4"
              >
                <ChevronLeft />
              </button>
              <button
                onClick={goNext}
                aria-label="Próximo veículo"
                className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-bg-card/90 p-2.5 text-ink ring-1 ring-line transition-colors hover:bg-lime hover:text-bg md:-right-4"
              >
                <ChevronRight />
              </button>
            </>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`/carros/${car.id}`}
            className="rounded-full bg-lime px-8 py-3.5 text-sm font-semibold text-bg transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Ver Detalhes
          </a>
          {car.below_fipe ? (
            <span className="rounded-full bg-lime/10 px-4 py-2 font-mono text-xs uppercase tracking-widest text-lime ring-1 ring-lime/40">
              Abaixo da Fipe
            </span>
          ) : null}
        </div>

        {cars.length > 1 && (
          <div className="mt-6 flex justify-center gap-2">
            {cars.map((c, i) => (
              <button
                key={c.id}
                onClick={() => setIndex(i)}
                aria-label={`Ir para veículo ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-6 bg-lime' : 'w-1.5 bg-line'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Direita: descrição + specs extras */}
      <div className="order-3 flex flex-col gap-4">
        <p className="text-sm leading-relaxed text-ink-muted">
          {car.description || 'Descrição não cadastrada para este veículo.'}
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-ink-muted">
          {car.year && <span>ANO <span className="text-ink">{car.year}</span></span>}
          {car.price && <span>PREÇO <span className="text-lime">{formatPrice(car.price)}</span></span>}
        </div>
      </div>
    </div>
  );
}
