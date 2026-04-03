import db from '../data/db.json';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const getDistricts = async () => {
    await delay(500);
    return db.districts;
};

export const getDistrictStats = async (id) => {
    await delay(600);
    const stats = db.crimeStats.find(item => item.districtId === id);

    if (!stats) {
        return {
            id, totalCrimes: 0, dangerLevel: 'НЕТ ДАННЫХ',
            types: [], trend: []
        };
    }

    const typeLabels = { theft: 'Кражи', robbery: 'Грабежи', fraud: 'Мошенничество', hooliganism: 'Хулиганство' };
    const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн'];

    return {
        id: stats.districtId,
        totalCrimes: stats.totalCrimes,
        dangerLevel: stats.totalCrimes > 200 ? 'КРИТИЧЕСКИЙ' : 'СТАБИЛЬНЫЙ',
        types: Object.entries(stats.types).map(([key, value]) => ({
            name: typeLabels[key] || key,
            count: value
        })),
        trend: stats.trend.map((val, index) => ({
            month: months[index] || `Мес ${index + 1}`,
            crimes: val
        }))
    };
};

export const getComplaints = async () => {
    await delay(400);
    return db.complaints;
};

export const getCameras = async () => {
    await delay(400);
    return db.cameras;
};