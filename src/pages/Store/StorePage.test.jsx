import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import StorePage from './StorePage';
import * as CartContext from '../../app/context/CartContext';

// Mock CartContext
vi.mock('../../app/context/CartContext', () => ({
    useCart: () => ({ addToCart: vi.fn() }),
}));

// Mock fetch
global.fetch = vi.fn();

describe('StorePage', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('shows loading state initially', () => {
        fetch.mockReturnValue(new Promise(() => { })); // Never resolves
        render(<StorePage />);
        expect(screen.getByText('Loading products...')).toBeInTheDocument();
    });

    it('renders products after fetch', async () => {
        const mockProducts = [
            { id: 1, title: 'Test Product 1', price: 10, image: 'img1.jpg' },
            { id: 2, title: 'Test Product 2', price: 20, image: 'img2.jpg' },
        ];

        fetch.mockResolvedValue({
            ok: true,
            json: async () => mockProducts,
        });

        render(<StorePage />);

        await waitFor(() => {
            expect(screen.getByText('Test Product 1')).toBeInTheDocument();
            expect(screen.getByText('Test Product 2')).toBeInTheDocument();
        });
    });

    it('shows error message on fetch failure', async () => {
        fetch.mockRejectedValue(new Error('API Error'));
        render(<StorePage />);

        await waitFor(() => {
            expect(screen.getByText('Error: API Error')).toBeInTheDocument();
        });
    });
});
