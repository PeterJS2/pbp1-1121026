export type Size = 'small' | 'medium' | 'large';

export type Label = 'vegan' | 'gluten_free' | 'halal' | 'low_cal';

export type Kategori = 'makanan' | 'minuman';

export interface Menu {
  id: string;
  nama: string; 
  deskripsi: string;
  harga: number;
  size: Size;
  label: Label;
  kategori: Kategori;
}

export interface CreateMenuDTO {
  nama: string;
  deskripsi: string;
  harga: number;
  size: Size;
  label: Label;
  kategori: Kategori;
}

export interface UpdateMenuDTO {
  nama?: string;
  deskripsi?: string;
  harga?: number;
  size?: Size;
  label?: Label;
  kategori?: Kategori;
}

export interface ApiResponse<T> {
  message: string;
  data: T;
}
