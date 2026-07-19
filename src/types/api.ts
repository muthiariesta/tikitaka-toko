export interface Store {
  id: string | number;
  name: string;
  slug: string;
  description?: string;
  city?: string;
  rating?: number;
  isOfficial?: boolean;
  logoUrl?: string;
  status?: string;
  productCount?: number;
}

export interface Brand {
  id: string | number;
  name: string;
  slug: string;
  description?: string;
  logoUrl?: string;
  productCount?: number;
}

export interface Category {
  id: string | number;
  name: string;
  slug: string;
  description?: string;
  productCount?: number;
}

export interface Review {
  id: string | number;
  reviewer: string;
  rating: number;
  comment: string;
  createdAt?: string;
}

export interface Product {
  id: string | number;
  name: string;
  slug: string;
  description?: string;
  price: number;
  stock: number;
  rating?: number;
  imageUrl?: string;
  discountPercentage?: number;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  condition?: string;
  createdAt?: string;
  updatedAt?: string;
  storeId?: string | number;
  categoryId?: string | number;
  brandId?: string | number;
  store?: Partial<Store>;
  category?: Partial<Category>;
  brand?: Partial<Brand>;
}

export interface ProductDetail extends Product {
  reviews?: Review[];
}

export interface MarketplaceStats {
  totalProducts?: number;
  totalStores?: number;
  totalCategories?: number;
  totalBrands?: number;
  featuredProducts?: number;
  newArrivalProducts?: number;
  officialStores?: number;
  lowStockProducts?: number;
  averageProductRating?: number;
  averageStoreRating?: number;
}
