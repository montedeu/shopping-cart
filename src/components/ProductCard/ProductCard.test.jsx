import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ProductCard from './ProductCard';
import * as CartContext from '../../app/context/CartContext';

// Mock the cart context
const mockAddToCart = vi.fn();
vi.mock('../../app/context/CartContext', () => ({
    useCart: () => ({
        addToCart: mockAddToCart,
    }),
}));

describe('ProductCard', () => {
    const product = {
        id: 1,
        title: 'Test Product',
        price: 99.99,
        image: 'test-image.jpg',
        description: 'Test Description',
    };

    it('renders product information correctly', () => {
        render(<ProductCard product={product} />);

        expect(screen.getByText('Test Product')).toBeInTheDocument();
        expect(screen.getByText('$99.99')).toBeInTheDocument();
        expect(screen.getByRole('img')).toHaveAttribute('src', 'test-image.jpg');
    });

    it('calls addToCart when button is clicked', () => {
        render(<ProductCard product={product} />);

        const button = screen.getByRole('button', { name: /add to cart/i });
        fireEvent.click(button);

        expect(mockAddToCart).toHaveBeenCalledWith(product);
    });

    it('shows visual feedback when added', async () => {
        render(<ProductCard product={product} />);

        const button = screen.getByRole('button', { name: /add to cart/i });
        fireEvent.click(button);

        expect(screen.getByRole('button')).toHaveTextContent('Added!');
        expect(button).toBeDisabled();
    });
});
