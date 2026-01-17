import { Link } from 'react-router-dom';
import styles from './HomePage.module.css';

const HomePage = () => {
    return (
        <div className={styles.hero}>
            <h1 className={styles.title}>Welcome to ModernShop</h1>
            <p className={styles.subtitle}>
                Discover the latest trends in fashion and electronics with our curated collection.
            </p>
            <Link to="/store" className={styles.ctaButton}>
                Shop Now
            </Link>
        </div>
    );
};

export default HomePage;