import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import HomePage from './HomePage';

describe('HomePage', () => {
    it('renders hero section correctly', () => {
        render(
            <BrowserRouter>
                <HomePage />
            </BrowserRouter>
        );

        expect(screen.getByText('Welcome to ModernShop')).toBeInTheDocument();
        expect(screen.getByText(/Discover the latest trends/i)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /shop now/i })).toBeInTheDocument();
    });
});
