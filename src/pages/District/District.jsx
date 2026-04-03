import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getDistrictStats } from '../../api/crimeApi';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import styles from './District.module.css';

function District() {
    const { id } = useParams();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            const statsData = await getDistrictStats(id);
            setStats(statsData);
            setLoading(false);
        };
        loadData();
    }, [id]);

    if (loading) return <div className={styles.loader}>Сбор данных из локальной базы...</div>;

    if (!stats || stats.dangerLevel === 'НЕТ ДАННЫХ') {
        return (
            <div className={styles.container}>
                <div className={styles.header}>
                    <Link to="/" className={styles.backButton}>← Назад к сетке</Link>
                    <h1 className={styles.title}>Детальная сводка: {id.toUpperCase()}</h1>
                </div>
                <div style={{ padding: '40px', backgroundColor: '#1e293b', borderRadius: '8px', color: '#94a3b8', border: '1px solid #334155' }}>
                    Сенсоры и патрули пока не передали статистику по данному сектору.
                </div>
            </div>
        );
    }

    const dangerColor = stats.dangerLevel === 'КРИТИЧЕСКИЙ' ? '#ef4444' : '#10b981';

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <Link to="/" className={styles.backButton}>← Назад к сетке</Link>
                <h1 className={styles.title}>Детальная сводка: {id.toUpperCase()}</h1>
            </div>

            <div className={styles.kpiGrid}>
                <div className={styles.kpiCard}>
                    <div className={styles.kpiLabel}>Зафиксировано инцидентов</div>
                    <div className={styles.kpiValue}>{stats.totalCrimes}</div>
                </div>
                <div className={styles.kpiCard} style={{ borderColor: dangerColor }}>
                    <div className={styles.kpiLabel}>Статус угрозы</div>
                    <div className={styles.kpiValue} style={{ color: dangerColor }}>{stats.dangerLevel}</div>
                </div>
            </div>

            <div className={styles.chartsGrid}>
                <div className={styles.chartWrapper}>
                    <h3 className={styles.chartTitle}>Динамика правонарушений (6 мес)</h3>
                    <div className={styles.chartContainer}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={stats.trend}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis dataKey="month" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" />
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }} />
                                <Line type="monotone" dataKey="crimes" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className={styles.chartWrapper}>
                    <h3 className={styles.chartTitle}>Распределение по типам</h3>
                    <div className={styles.chartContainer}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={stats.types}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis dataKey="name" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" />
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }} />
                                <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default District;