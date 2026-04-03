import { useEffect, useState } from 'react';
import { getCameras } from '../../api/crimeApi';
import styles from './Cameras.module.css';

function Cameras() {
    const [cameras, setCameras] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getCameras().then(data => {
            setCameras(data);
            setLoading(false);
        });
    }, []);

    if (loading) return <div style={{color: '#3b82f6', padding: '20px', fontFamily: 'monospace', fontSize: '1.2rem'}}>Подключение к системам видеонаблюдения...</div>;

    return (
        <div className={styles.container}>
            <h1>Мониторинг систем видеонаблюдения</h1>
            <div className={styles.grid}>
                {cameras.map(cam => (
                    <div key={cam.id} className={styles.camCard}>
                        <div className={styles.videoPlaceholder}>
                            <video width="100%" controls muted autoPlay loop>
                                <source src={cam.videoUrl} type="video/mp4" />
                                Ваш браузер не поддерживает видео.
                            </video>
                        </div>
                        <div className={styles.camTitle}>{cam.title}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Cameras;