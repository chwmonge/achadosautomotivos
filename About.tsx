import { api } from './client';
import type { Testimonial } from '../types';

export async function getTestimonials(): Promise<Testimonial[]> {
  const { data } = await api.get('/api/testimonials');
  return data;
}

export async function createTestimonial(payload: Partial<Testimonial>): Promise<Testimonial> {
  const { data } = await api.post('/api/testimonials', payload);
  return data;
}

export async function deleteTestimonial(id: number): Promise<void> {
  await api.delete(`/api/testimonials/${id}`);
}
