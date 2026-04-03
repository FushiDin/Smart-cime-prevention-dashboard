const MOCK_COMPLAINTS = [
    { id: 1, district: 'almaly', text: 'Неисправное освещение во дворе дома 42', date: '2023-10-01' },
    { id: 2, district: 'medeu', text: 'Подозрительная активность в парке в ночное время', date: '2023-10-02' },
    { id: 3, district: 'auezov', text: 'Стихийная парковка блокирует проезд спецтехники', date: '2023-10-03' },
];

export const getComplaints = async () => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_COMPLAINTS), 400));
};