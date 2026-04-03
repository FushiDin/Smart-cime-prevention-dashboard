import axios from 'axios';

const API_KEY = process.env.REACT_APP_GEMINI_API_KEY;
const MODEL_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";

export const analyzeCrimeData = async (prompt) => {
    if (!API_KEY) {
        console.warn("Gemini API Key missing. Returning fallback.");
        return "Ошибка: API ключ не найден. (FALLBACK: Анализ невозможен без ключа доступа).";
    }

    try {
        const response = await axios.post(`${MODEL_URL}?key=${API_KEY}`, {
            contents: [{ parts: [{ text: prompt }] }]
        });
        return response.data.candidates[0].content.parts[0].text;
    } catch (error) {
        console.error("AI Analysis error:", error);
        return "Произошла ошибка при обращении к AI ядру системы.";
    }
};