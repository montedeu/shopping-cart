import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { CartProvider, useCart } from './CartContext';

// Mock localStorage
const localStorageMock = (() => {
    let store = {};
    return {
        getItem: vi.fn((key) => store[key] || null),
        setItem: vi.fn((key, value) => {
            store[key] = value.toString();
        }),
        clear: vi.fn(() => {
            store = {};
        }),
    };
})();

Object.defineProperty(window, 'localStorage', {
    value: localStorageMock,
});

describe('CartContext', () => {
    beforeEach(() => {
        window.localStorage.clear();
        vi.clearAllMocks();
    });

    const wrapper = ({ children }) => <CartProvider>{children}</CartProvider>;

    it('provides initial empty state', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        expect(result.current.cartItems).toEqual([]);
        expect(result.current.cartCount).toBe(0);
        expect(result.current.cartTotal).toBe(0);
    });

    it('adds item to cart', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        const product = { id: 1, title: 'Test Product', price: 10 };

        act(() => {
            result.current.addToCart(product);
        });

        expect(result.current.cartItems).toHaveLength(1);
        expect(result.current.cartItems[0]).toEqual({ ...product, quantity: 1 });
        expect(result.current.cartCount).toBe(1);
        expect(result.current.cartTotal).toBe(10);
    });

    it('increments quantity when adding existing item', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        const product = { id: 1, title: 'Test Product', price: 10 };

        act(() => {
            result.current.addToCart(product);
        });

        act(() => {
            result.current.addToCart(product);
        });

        expect(result.current.cartItems).toHaveLength(1);
        expect(result.current.cartItems[0].quantity).toBe(2);
        expect(result.current.cartCount).toBe(2);
        expect(result.current.cartTotal).toBe(20);
    });

    it('removes item from cart', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        const product = { id: 1, title: 'Test Product', price: 10 };

        act(() => {
            result.current.addToCart(product);
            result.current.removeFromCart(product.id);
        });

        expect(result.current.cartItems).toEqual([]);
        expect(result.current.cartCount).toBe(0);
    });

    it('updates quantity', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        const product = { id: 1, title: 'Test Product', price: 10 };

        act(() => {
            result.current.addToCart(product);
            result.current.updateQuantity(product.id, 5);
        });

        expect(result.current.cartItems[0].quantity).toBe(5);
        expect(result.current.cartTotal).toBe(50);
    });

    it('removes item when quantity updated to 0', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        const product = { id: 1, title: 'Test Product', price: 10 };

        act(() => {
            result.current.addToCart(product);
            result.current.updateQuantity(product.id, 0);
        });

        expect(result.current.cartItems).toEqual([]);
    });
});
