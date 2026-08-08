import { Link } from 'react-router-dom';
import type { Car } from '../types';
import { resolveImageUrl } from '../api/client';
import { formatKm, formatPrice } from '../utils/format';
import { Gauge, Gear } from './icons';
import CarBackdrop from './CarBackdrop';

export default function CarCard({ car }: { car: Car }) {
  return (
    <Link
      to={`/carros/${car.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-bg-card ring-1 ring-line transition-all hover:ring-lime/60"
    >
      <div className="aspect-square w-full p-3">
        <div className="h-full w-full">
          <CarBackdrop>
            {car.image_url ? (
              <img
                src={resolveImageUrl(car.image_url) ?? ''}
                alt={`${car.brand} ${car.model}`}
                loading="lazy"
                className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs text-ink-muted">
                Sem imagem
              </div>
            )}
          </CarBackdrop>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 px-4 pb-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-xl leading-none tracking-wide text-ink">
            {car.brand} {car.model}
          </h3>
          {car.below_fipe && (
            <span className="shrink-0 rounded-full bg-lime/10 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-lime ring-1 ring-lime/40">
              Abaixo Fipe
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-ink-muted">
          {car.year && <span>{car.year}</span>}
          <span className="flex items-center gap-1"><Gear className="h-3.5 w-3.5" />{car.transmission}</span>
          {car.km && <span className="flex items-center gap-1"><Gauge className="h-3.5 w-3.5" />{formatKm(car.km)}</span>}
        </div>

        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-display text-2xl text-lime">
            {car.price ? formatPrice(car.price) : ''}
          </span>
          <span className="text-xs font-semibold text-ink-muted transition-colors group-hover:text-lime">
            Ver detalhes →
          </span>
        </div>
      </div>
    </Link>
  );
}
