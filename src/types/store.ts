export type DepartmentId =
  | 'all'
  | 'tile'
  | 'flooring'
  | 'paint'
  | 'plumbing'
  | 'drymix'
  | 'tools';

export interface Department {
  id: DepartmentId;
  label: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  priceDelta: number;
  skuSuffix: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface StoreStock {
  storeId: string;
  storeName: string;
  quantity: number;
}

export type MaterialVisualKind =
  | 'plaster_bag'
  | 'acoustic_wool'
  | 'clinker_brick'
  | 'flush_door'
  | 'track_light'
  | 'granite_sink';

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  country: string;
  department: Exclude<DepartmentId, 'all'>;
  departmentLabel: string;
  unitLabel: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount: number;
  shortSpec: string;
  description: string;
  imageUrl?: string;
  visualKind?: MaterialVisualKind;
  inStock: boolean;
  isBestseller?: boolean;
  coverageSqmPerUnit?: number;
  variants: ProductVariant[];
  specs: ProductSpec[];
  stockByStore: StoreStock[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface HypermarketStore {
  id: string;
  name: string;
  address: string;
  hours: string;
  pickupWindow: string;
  phone: string;
  hasTintingStudio: boolean;
  hasTimberCutting: boolean;
}

export interface InteriorCollection {
  id: string;
  title: string;
  styleTag: string;
  summary: string;
  areaEstimate: string;
  productIds: string[];
  accentHex: string;
}

export type SortOption = 'popular' | 'price_asc' | 'price_desc' | 'rating';

export type DeliveryMethod = 'delivery' | 'pickup';

export type PaymentMethod = 'card_online' | 'cod' | 'split';

export interface OrderReceipt {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  deliveryMethod: DeliveryMethod;
  addressOrStore: string;
  paymentMethod: PaymentMethod;
  items: Array<{
    name: string;
    variantLabel: string;
    sku: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }>;
  subtotal: number;
  deliveryFee: number;
  total: number;
}
