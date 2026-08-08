import { useEffect, useState } from 'react';
import { getTestimonials, createTestimonial, deleteTestimonial } from '../../api/testimonials';
import { uploadCarImage } from '../../api/cars';
import type { Testimonial } from '../../types';
import { resolveImageUrl } from '../../api/client';
import { Star } from '../../components/icons';

const emptyForm = { name: '', rating: 5, comment: '', photo_url: '' };

export default function AdminTestimonials() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  function load() {
    setLoading(true);
    getTestimonials().then(setItems).finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadCarImage(file);
      setForm((f) => ({ ...f, photo_url: url }));
    } catch {
      setError('Falha ao enviar foto.');
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.comment) {
      setError('Nome e comentário são obrigatórios.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await createTestimonial(form);
      setForm(emptyForm);
      load();
    } catch {
      setError('Não foi possível salvar o depoimento.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm('Excluir este depoimento?')) return;
    await deleteTestimonial(id);
    load();
  }

  return (
    <div>
      <h1 className="mb-6 font-display text-2xl tracking-wide text-ink">Depoimentos ({items.length})</h1>

      <form onSubmit={handleSubmit} className="mb-10 grid grid-cols-1 gap-4 rounded-2xl bg-bg-card p-6 ring-1 ring-line sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block font-mono text-xs uppercase tracking-widest text-ink-muted">Nome do cliente *</span>
          <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="input" />
        </label>
        <label className="block">
          <span className="mb-1 block font-mono text-xs uppercase tracking-widest text-ink-muted">Nota (1 a 5)</span>
          <input
            type="number" min={1} max={5}
            value={form.rating}
            onChange={(e) => setForm((f) => ({ ...f, rating: Number(e.target.value) }))}
            className="input"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1 block font-mono text-xs uppercase tracking-widest text-ink-muted">Comentário *</span>
          <textarea
            value={form.comment}
            onChange={(e) => setForm((f) => ({ ...f, comment: e.target.value }))}
            rows={3}
            className="input"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1 block font-mono text-xs uppercase tracking-widest text-ink-muted">Foto (opcional)</span>
          <input
            type="file"
            accept="image/png,image/webp,image/jpeg"
            onChange={handleFile}
            className="w-full text-xs text-ink-muted file:mr-3 file:rounded-lg file:border-0 file:bg-bg-panel file:px-3 file:py-2 file:text-xs file:text-ink file:ring-1 file:ring-line"
          />
          {uploading && <span className="mt-1 block text-xs text-lime">Enviando…</span>}
        </label>

        {error && <p className="text-sm text-red-400 sm:col-span-2">{error}</p>}

        <button
          type="submit"
          disabled={saving || uploading}
          className="w-fit rounded-full bg-lime px-6 py-3 text-sm font-semibold text-bg transition-transform hover:scale-[1.02] disabled:opacity-60 sm:col-span-2"
        >
          {saving ? 'Salvando…' : 'Adicionar depoimento'}
        </button>
      </form>

      {loading ? (
        <p className="text-ink-muted">Carregando…</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((t) => (
            <div key={t.id} className="flex flex-col gap-3 rounded-2xl bg-bg-card p-5 ring-1 ring-line">
              <div className="flex items-center gap-3">
                {t.photo_url ? (
                  <img src={resolveImageUrl(t.photo_url) ?? ''} alt={t.name} className="h-9 w-9 rounded-full object-cover" />
                ) : (
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-lime/10 text-xs text-lime">
                    {t.name.charAt(0)}
                  </div>
                )}
                <span className="text-sm font-medium text-ink">{t.name}</span>
              </div>
              <div className="flex gap-0.5 text-lime">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5" filled={i < t.rating} />
                ))}
              </div>
              <p className="text-sm text-ink-muted">"{t.comment}"</p>
              <button onClick={() => handleDelete(t.id)} className="mt-auto w-fit text-xs text-ink-muted hover:text-red-400">
                Excluir
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
