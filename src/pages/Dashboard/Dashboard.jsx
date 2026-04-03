import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDistricts } from '../../api/crimeApi';
import styles from './Dashboard.module.css';

function Dashboard() {
    const [districts, setDistricts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDistricts = async () => {
            const data = await getDistricts();
            setDistricts(data);
            setLoading(false);
        };
        fetchDistricts();
    }, []);

    if (loading) return <div className={styles.loader}>Загрузка данных сканирования...</div>;

    return (
        <div>
            <h1 className={styles.title}>Оперативная сводка по районам</h1>
            <div className={styles.grid}>
                {districts.map(district => (
                    <Link to={`/district/${district.id}`} key={district.id} className={styles.card}>
                        <div className={styles.cardHeader}>Объект мониторинга</div>
                        <h3 className={styles.cardTitle}>{district.name} район</h3>
                        <div className={styles.cardAction}>Анализ →</div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default Dashboard;