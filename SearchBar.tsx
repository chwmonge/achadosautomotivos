export type Transmission = 'Manual' | 'Automático';

export interface Car {
  id: number;
  brand: string;
  model: string;
  year: string | null;
  price: string | null;
  km: string | null;
  transmission: Transmission;
  description: string | null;
  image_url: string | null;
  featured: boolean;
  hero_order: number | null;
  below_fipe: boolean;
  created_at: string;
}

export interface Testimonial {
  id: number;
  name: string;
  rating: number;
  comment: string;
  photo_url: string | null;
  created_at: string;
}
