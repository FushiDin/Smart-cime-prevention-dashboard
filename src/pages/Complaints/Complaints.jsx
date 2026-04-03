import { useEffect, useState } from 'react';
import { getComplaints } from '../../api/crimeApi';
import styles from './Complaints.module.css';

function Complaints() {
    const [complaints, setComplaints] = useState([]);
    const [filter, setFilter] = useState('all');
    const [newText, setNewText] = useState('');

    useEffect(() => {
        getComplaints().then(setComplaints);
    }, []);

    const handleAdd = (e) => {
        e.preventDefault();
        const newItem = {
            id: Date.now(),
            district: 'almaly',
            text: newText,
            date: new Date().toISOString().split('T')[0]
        };
        setComplaints([newItem, ...complaints]);
        setNewText('');
    };

    const filtered = filter === 'all' ? complaints : complaints.filter(c => c.district === filter);

    return (
        <div className={styles.container}>
            <h1>Реестр жалоб жителей</h1>

            <form onSubmit={handleAdd} className={styles.form}>
                <textarea
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                    placeholder="Введите текст жалобы..."
                    required
                />
                <button type="submit">Зарегистрировать обращение</button>
            </form>

            <div className={styles.filters}>
                <button onClick={() => setFilter('all')}>Все районы</button>
                <button onClick={() => setFilter('almaly')}>Алмалинский</button>
                <button onClick={() => setFilter('medeu')}>Медеуский</button>
                <button onClick={() => setFilter('auezov')}>Ауэзовский</button>
            </div>

            <div className={styles.list}>
                {filtered.map(c => (
                    <div key={c.id} className={styles.card}>
                        <div className={styles.cardMeta}>{c.date} | Район: {c.district.toUpperCase()}</div>
                        <p>{c.text}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Complaints;