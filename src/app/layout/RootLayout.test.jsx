import {
    describe,
    it,
    expect,
    beforeEach,
} from 'vitest';
import {
    render,
    screen,
} from '@testing-library/react';
import App from '../App.jsx';

describe("RootLayout Component", () => {
    beforeEach(() => {
        render(<App />);
    });

    it("renders navigation links", () => {
        expect(screen.getByText("Home")).toBeInTheDocument();
        expect(screen.getByText("Store")).toBeInTheDocument();
        expect(screen.getByText("Cart")).toBeInTheDocument();
    });

    it("navigates to correct links", () => {
        expect(screen.getByText("Home").getAttribute("href")).toBe("/");
        expect(screen.getByText("Store").getAttribute("href")).toBe("/store");
        expect(screen.getByText("Cart").getAttribute("href")).toBe("/cart");
    });

    it("route switching works", async () => {
        // Initial load (Home)
        expect(screen.getByText("Welcome to ModernShop")).toBeInTheDocument();
        // Use queryByText for elements that shouldn't be there
        expect(screen.queryByText("Our Collection")).not.toBeInTheDocument();

        // Navigate to Store
        const storeLink = screen.getByRole('link', { name: /store/i });
        storeLink.click();

        // Wait for async navigation/render if needed, but here it's likely sync enough for Vitest
        // Note: In a real app with lazy loading or data fetching, we might need 'await findByText'
        // For this test using static text in components:
        expect(await screen.findByText("Our Collection")).toBeInTheDocument();
        expect(screen.queryByText("Welcome to ModernShop")).not.toBeInTheDocument();

        // Navigate to Cart
        const cartLink = screen.getByRole('link', { name: /cart/i });
        cartLink.click();
        expect(await screen.findByText("Your Cart")).toBeInTheDocument();
        expect(screen.queryByText("Our Collection")).not.toBeInTheDocument();
    });

    it("matches snapshot", () => {
        const { container } = render(<App />);
        expect(container).toMatchSnapshot();
    });
})