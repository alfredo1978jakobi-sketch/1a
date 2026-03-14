import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: number;
  name: string;
  price: string;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  total: number;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: number) => void;
  clearCart: () => void;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      addItem: (item) => {
        const currentItems = get().items;
        const existingItem = currentItems.find((i) => i.id === item.id);
        let newItems;

        if (existingItem) {
          newItems = currentItems.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
          );
        } else {
          newItems = [...currentItems, { ...item, quantity: 1 }];
        }
        
        const newTotal = newItems.reduce((acc, i) => acc + parseFloat(i.price) * i.quantity, 0);
        set({ items: newItems, total: newTotal });
      },
      removeItem: (id) => {
        const newItems = get().items.filter((i) => i.id !== id);
        const newTotal = newItems.reduce((acc, i) => acc + parseFloat(i.price) * i.quantity, 0);
        set({ items: newItems, total: newTotal });
      },
      clearCart: () => set({ items: [], total: 0 }),
    }),
    {
      name: 'cart-storage',
    }
  )
);
