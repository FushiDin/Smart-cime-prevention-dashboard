const MOCK_CAMERAS = [
    { id: 1, title: 'Камера №1 — Алмалинский район (ЦУП)', url: '#' },
    { id: 2, title: 'Камера №2 — Медеуский район (Парк)', url: '#' },
    { id: 3, title: 'Камера №3 — Бостандыкский район (Перекресток)', url: '#' },
    { id: 4, title: 'Камера №4 — Алатауский район (Въезд)', url: '#' },
];

export const getCameras = async () => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_CAMERAS), 400));
};