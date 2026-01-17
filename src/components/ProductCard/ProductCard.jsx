import { useState } from 'react';
import { useCart } from '../../app/context/CartContext';

import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const [isAdding, setIsAdding] = useState(false);

    const handleAddToCart = () => {
        setIsAdding(true);
        addToCart(product);

        // Visual feedback
        setTimeout(() => {
            setIsAdding(false);
        }, 500);
    };

    return (
        <div className={styles.card}>
            <div className={styles.imageContainer}>
                <img src={product.image} alt={product.title} className={styles.image} />
            </div>
            <div className={styles.content}>
                <h3 className={styles.title} title={product.title}>{product.title}</h3>
                <div className={styles.price}>${product.price.toFixed(2)}</div>
                <p className={styles.description} title={product.description}>{product.description}</p>
            </div>
            <div className={styles.footer}>
                <button
                    onClick={handleAddToCart}
                    className={styles.addButton}
                    disabled={isAdding}
                >
                    {isAdding ? 'Added!' : 'Add to Cart'}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
