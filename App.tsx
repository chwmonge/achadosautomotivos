import type { Testimonial } from '../types';
import { Star } from './icons';
import { resolveImageUrl } from '../api/client';

export default function Testimonials({ items }: { items: Testimonial[] }) {
  if (!items.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-lime">Depoimentos</span>
          <h2 className="mt-2 font-display text-3xl tracking-wide text-ink md:text-4xl">
            Quem comprou, recomenda
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {items.slice(0, 6).map((t) => (
          <div key={t.id} className="flex flex-col gap-4 rounded-2xl bg-bg-card p-6 ring-1 ring-line">
            <div className="flex gap-1 text-lime">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4" filled={i < t.rating} />
              ))}
            </div>
            <p className="text-sm leading-relaxed text-ink-muted">“{t.comment}”</p>
            <div className="mt-auto flex items-center gap-3 pt-2">
              {t.photo_url ? (
                <img
                  src={resolveImageUrl(t.photo_url) ?? ''}
                  alt={t.name}
                  className="h-9 w-9 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-lime/10 font-mono text-xs text-lime">
                  {t.name.charAt(0)}
                </div>
              )}
              <span className="text-sm font-medium text-ink">{t.name}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
