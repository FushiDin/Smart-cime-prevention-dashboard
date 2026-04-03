import { useState } from 'react';
import { analyzeCrimeData } from '../../api/aiApi';
import styles from './AiAnalysis.module.css';

function AiAnalysis() {
    const [prompt, setPrompt] = useState('');
    const [result, setResult] = useState('');
    const [loading, setLoading] = useState(false);

    const handleAnalyze = async () => {
        setLoading(true);
        const response = await analyzeCrimeData(prompt);
        setResult(response);
        setLoading(false);
    };

    return (
        <div className={styles.container}>
            <h1>AI Аналитическая лаборатория</h1>
            <div className={styles.inputBox}>
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Введите данные или вопрос для анализа (например: 'Проанализируй риск роста краж в Алмалинском районе')..."
                />
                <button onClick={handleAnalyze} disabled={loading}>
                    {loading ? "Вычисление..." : "Запустить анализ данных"}
                </button>
            </div>
            {result && (
                <div className={styles.resultBox}>
                    <h3>Результат анализа системы:</h3>
                    <div className={styles.responseText}>{result}</div>
                </div>
            )}
        </div>
    );
}

export default AiAnalysis;