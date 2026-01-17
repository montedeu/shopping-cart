import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import CartPage from './CartPage';
import * as CartContext from '../../app/context/CartContext';

// Mock the cart context
vi.mock('../../app/context/CartContext', () => ({
    useCart: vi.fn(),
}));

describe('CartPage', () => {
    const mockRemoveFromCart = vi.fn();
    const mockUpdateQuantity = vi.fn();

    const renderCartPage = () => {
        render(
            <BrowserRouter>
                <CartPage />
            </BrowserRouter>
        );
    };

    it('renders empty state correctly', () => {
        vi.spyOn(CartContext, 'useCart').mockReturnValue({
            cartItems: [],
            cartTotal: 0,
        });
        renderCartPage();

        expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
        expect(screen.getByText('Start Shopping')).toBeInTheDocument();
    });

    it('renders cart items and summary', () => {
        const items = [
            { id: 1, title: 'Item 1', price: 10, quantity: 2, image: 'img1.jpg' },
        ];
        vi.spyOn(CartContext, 'useCart').mockReturnValue({
            cartItems: items,
            cartTotal: 20,
            removeFromCart: mockRemoveFromCart,
            updateQuantity: mockUpdateQuantity,
        });
        renderCartPage();

        expect(screen.getByText('Item 1')).toBeInTheDocument();
        expect(screen.getByText('$10.00')).toBeInTheDocument();
        expect(screen.getByText('2')).toBeInTheDocument(); // Quantity
        expect(screen.getByText('$20.00')).toBeInTheDocument(); // Total
    });

    it('calls updateQuantity when +/- buttons clicked', () => {
        const items = [{ id: 1, title: 'Item 1', price: 10, quantity: 1, image: 'img1.jpg' }];
        vi.spyOn(CartContext, 'useCart').mockReturnValue({
            cartItems: items,
            updateQuantity: mockUpdateQuantity,
            cartTotal: 10,
        });
        renderCartPage();

        fireEvent.click(screen.getByLabelText('Increase quantity'));
        expect(mockUpdateQuantity).toHaveBeenCalledWith(1, 2);

        fireEvent.click(screen.getByLabelText('Decrease quantity'));
        expect(mockUpdateQuantity).toHaveBeenCalledWith(1, 0);
    });
});
