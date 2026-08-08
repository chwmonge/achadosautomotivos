import type { ReactNode } from 'react';

/**
 * Painel de fundo padronizado para as fotos de carro com fundo transparente.
 * Reproduz o efeito da referência: painel levemente mais claro, gradiente
 * radial sutil e uma "faixa de luz" horizontal atrás do veículo.
 */
export default function CarBackdrop({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex items-center justify-center overflow-hidden rounded-[28px] bg-bg-panel">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 45%, rgba(198,241,53,0.08), transparent 70%)',
        }}
      />
      <div
        className="absolute left-0 right-0 top-1/2 h-24 -translate-y-1/2 opacity-40 blur-2xl"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(198,241,53,0.25), transparent)' }}
      />
      <div className="relative z-10 flex h-full w-full items-center justify-center p-6">
        {children}
      </div>
    </div>
  );
}
