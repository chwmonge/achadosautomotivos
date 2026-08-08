export function formatPrice(price?: string | null): string {
  if (!price) return '';
  const n = Number(price);
  if (Number.isNaN(n)) return price;
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
}

export function formatKm(km?: string | null): string {
  if (!km) return '';
  const n = Number(km);
  if (Number.isNaN(n)) return km;
  return `${n.toLocaleString('pt-BR')} km`;
}
