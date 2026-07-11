export type Language = 'zh' | 'en';

export type Category = 'computer' | 'phone' | 'headphones' | 'watch';

export type RegionCode = 'CN' | 'US' | 'GB' | 'FR' | 'DE';

export type SellerType = 'official' | 'carrier' | 'retailer' | 'marketplace';

export type Region = {
  code: RegionCode;
  name: Record<Language, string>;
  currency: string;
  locale: string;
  channels: string[];
};

export type ProductSpecGroup = {
  title: Record<Language, string>;
  items: Array<{
    label: Record<Language, string>;
    value: Record<Language, string>;
  }>;
};

export type PurchaseLink = {
  region: RegionCode;
  seller: string;
  type: SellerType;
  price: number;
  url: string;
  inStock: boolean;
  officialWarranty: boolean;
};

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: Category;
  tagline: Record<Language, string>;
  summary: Record<Language, string>;
  imageTone: string;
  release: string;
  strengths: Record<Language, string[]>;
  specs: ProductSpecGroup[];
  links: PurchaseLink[];
};
