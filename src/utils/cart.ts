import { CartStateMap } from '@/types/product';

const STORAGE_KEY = 'banki-shop-cart';

export function loadCartState(): CartStateMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') {
      return {};
    }

    const result: CartStateMap = {};
    Object.keys(parsed as Record<string, unknown>).forEach((key) => {
      const value = (parsed as Record<string, unknown>)[key];
      if (typeof value === 'boolean') {
        result[key] = value;
      }
    });
    return result;
  } catch {
    return {};
  }
}

export function saveCartState(state: CartStateMap): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function formatPrice(value: number): string {
  const formatted = value
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${formatted} $`;
}
