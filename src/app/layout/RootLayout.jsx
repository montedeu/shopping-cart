import RoutesConfig from '../routes.jsx';
import NavBar from '../../components/NavBar.jsx';
import styles from './RootLayout.module.css';

const RootLayout = () => {
    return (
        <div className={styles.layout}>
            <nav className={styles.navbar}>
                <NavBar />
            </nav>
            <main className={styles.mainContent}>
                <RoutesConfig />
            </main>
        </div>
    )
}

export default RootLayout;