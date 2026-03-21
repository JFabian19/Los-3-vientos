export interface MenuItem {
  nombre: string;
  precio: number | null;
  descripcion?: string;
}

export interface SubCategory {
  nombre: string;
  items: MenuItem[];
}

export interface MenuCategory {
  categoria: string;
  imagen?: string;
  nota?: string;
  items?: MenuItem[];
  subcategorias?: SubCategory[];
}

export interface RestaurantInfo {
  nombre: string;
  tipo: string;
  direccion: string;
  whatsapp: string;
  facebook: string;
  instagram: string;
  tiktok: string;
}

export interface MenuData {
  informacion_negocio: RestaurantInfo;
  menu: MenuCategory[];
}