import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import NavBar from './NavBar';
import * as CartContext from '../app/context/CartContext';

// Mock the cart context
vi.mock('../app/context/CartContext', () => ({
    useCart: vi.fn(),
}));

describe('NavBar', () => {
    const renderNavBar = () => {
        render(
            <BrowserRouter>
                <NavBar />
            </BrowserRouter>
        );
    };

    it('renders links correctly', () => {
        vi.spyOn(CartContext, 'useCart').mockReturnValue({ cartCount: 0 });
        renderNavBar();

        expect(screen.getByText('Home')).toBeInTheDocument();
        expect(screen.getByText('Store')).toBeInTheDocument();
        expect(screen.getByText('Cart')).toBeInTheDocument();
    });

    it('shows cart count badge when items exist', () => {
        vi.spyOn(CartContext, 'useCart').mockReturnValue({ cartCount: 5 });
        renderNavBar();

        expect(screen.getByText('5')).toBeInTheDocument();
    });

    it('does not show cart badge when empty', () => {
        vi.spyOn(CartContext, 'useCart').mockReturnValue({ cartCount: 0 });
        renderNavBar();

        const badge = screen.queryByText('0');
        expect(badge).not.toBeInTheDocument();
    });
});
