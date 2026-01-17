import { Link } from 'react-router-dom';
import { useCart } from '../../app/context/CartContext';
import styles from './CartPage.module.css';

const CartPage = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

    const handleCheckout = () => {
        alert('Checkout functionality is not implemented in this demo.');
    };

    if (cartItems.length === 0) {
        return (
            <div className={styles.container}>
                <h1 className={styles.title}>Your Cart</h1>
                <div className={styles.emptyCart}>
                    <p className={styles.emptyMessage}>Your cart is empty.</p>
                    <Link to="/store" className={styles.shopLink}>Start Shopping</Link>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Your Cart</h1>

            <div className={styles.cartList}>
                {cartItems.map(item => (
                    <div key={item.id} className={styles.cartItem}>
                        <img src={item.image} alt={item.title} className={styles.itemImage} />

                        <div className={styles.itemDetails}>
                            <h3 className={styles.itemName}>{item.title}</h3>
                            <p className={styles.itemPrice}>${item.price.toFixed(2)}</p>
                        </div>

                        <div className={styles.quantityControls}>
                            <button
                                className={styles.qtyBtn}
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                aria-label="Decrease quantity"
                            >
                                -
                            </button>
                            <span className={styles.qtyValue}>{item.quantity}</span>
                            <button
                                className={styles.qtyBtn}
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                aria-label="Increase quantity"
                            >
                                +
                            </button>
                        </div>

                        <button
                            className={styles.removeBtn}
                            onClick={() => removeFromCart(item.id)}
                        >
                            Remove
                        </button>
                    </div>
                ))}
            </div>

            <div className={styles.summary}>
                <div className={styles.summaryRow}>
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                </div>
                <button className={styles.checkoutBtn} onClick={handleCheckout}>
                    Proceed to Checkout
                </button>
            </div>
        </div>
    );
};

export default CartPage;