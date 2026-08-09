export type BuyButtonState = 'idle' | 'processing' | 'inCart';

export interface GallerySlide {
  src: string;
  objectPosition?: string;
  alt?: string;
}

export interface Product {
  id: string;
  title: string;
  artist: string;
  displayName: string;
  description: string;
  price: number | null;
  oldPrice: number | null;
  sold: boolean;
  image: string;
  imagePosition?: string;
  imageFrame?: {
    width: string;
    left: string;
  };
  images: GallerySlide[];
}

export interface CartStateMap {
  [productId: string]: boolean;
}
