import { Link, Outlet, useLocation } from 'react-router-dom';
import styles from './Layout.module.css';

function Layout() {
    const location = useLocation();

    // Простая функция для подсветки активной вкладки
    const getLinkClass = (path) => {
        return location.pathname === path
            ? `${styles.navItem} ${styles.active}`
            : styles.navItem;
    };

    return (
        <div className={styles.appContainer}>
            <aside className={styles.sidebar}>
                <div className={styles.logo}>
                    SCPD <span>System</span>
                </div>
                <nav className={styles.nav}>
                    <Link to="/" className={getLinkClass('/')}>
                        Dashboard
                    </Link>
                    <Link to="/complaints" className={getLinkClass('/complaints')}>
                        Жалобы жителей
                    </Link>
                    <Link to="/cameras" className={getLinkClass('/cameras')}>
                        Видеонаблюдение
                    </Link>
                    <Link to="/ai-analysis" className={getLinkClass('/ai-analysis')}>
                        AI Аналитика
                    </Link>
                </nav>
            </aside>
            <div className={styles.mainWrapper}>
                <header className={styles.header}>
                    <h2>Smart Crime Prevention Dashboard // Almaty</h2>
                    <div className={styles.userInfo}>Аналитик-01 | Система активна</div>
                </header>
                <main className={styles.content}>
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default Layout;