import { NavLink } from 'react-router-dom';
import { useCart } from '../app/context/CartContext';
import styles from './NavBar.module.css';

const NavBar = () => {
    const { cartCount } = useCart();

    return (
        <div className={styles.navContainer}>
            <NavLink
                to="/"
                className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
            >
                Home
            </NavLink>
            <NavLink
                to="/store"
                className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
            >
                Store
            </NavLink>
            <NavLink
                to="/cart"
                className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
            >
                Cart
                {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
            </NavLink>
        </div>
    );
};

export default NavBar;
