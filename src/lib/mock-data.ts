import { format } from 'date-fns';
import { SensorData } from './types';

function createDataPoint(timestamp: number): SensorData {
  const date = new Date(timestamp);
  
  // Simulate daily and hourly cycles
  const hour = date.getHours();
  const dayOfYear = (Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - Date.UTC(date.getFullYear(), 0, 0)) / 24 / 60 / 60 / 1000;
  
  // Temperature: seasonal + daily variation + noise
  const seasonalVariation = 10 * Math.sin((dayOfYear / 365.25) * 2 * Math.PI - Math.PI / 2);
  const dailyVariation = 5 * Math.sin((hour / 24) * 2 * Math.PI - Math.PI / 2);
  const temperature = 15 + seasonalVariation + dailyVariation + (Math.random() - 0.5);

  // Humidity: inversely related to temperature + noise
  const humidity = 70 - (temperature - 15) * 2 + (Math.random() - 0.5) * 5;

  // Soil Moisture: decays over time, "watered" randomly + noise
  const moistureDecay = ((hour % 24) / 24) * 20;
  const isWatered = Math.random() < 0.05; // 5% chance of being watered each hour
  const soil_moisture_percent = (isWatered ? 80 : 60) - moistureDecay + (Math.random() - 0.5) * 5;
  
  return {
    timestamp: timestamp,
    datetime: format(date, "yyyy-MM-dd HH:mm:ss"),
    temperature: parseFloat(Math.min(40, Math.max(0, temperature)).toFixed(2)),
    humidity: parseFloat(Math.min(100, Math.max(20, humidity)).toFixed(2)),
    soil_moisture_percent: parseFloat(Math.min(100, Math.max(0, soil_moisture_percent)).toFixed(2)),
    soil_moisture_raw: Math.floor(4095 * (soil_moisture_percent / 100)),
  };
}

export function generateInitialSensorData(count: number): SensorData[] {
  const data: SensorData[] = [];
  let currentTimestamp = new Date().getTime();
  for (let i = 0; i < count; i++) {
    data.push(createDataPoint(currentTimestamp));
    currentTimestamp -= (5 * 60 * 1000); // 5 minutes apart
  }
  return data;
}

export function generateNextSensorDataPoint(latestDataPoint: SensorData): SensorData {
    const newTimestamp = new Date().getTime();
    return createDataPoint(newTimestamp);
}
