import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { SensorData } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function exportToCsv(data: SensorData[], filename: string) {
  if (data.length === 0) {
    console.warn("No data to export.");
    return;
  }

  const headers = "timestamp,datetime,temperature,humidity,soil_moisture_percent,soil_moisture_raw";
  const rows = data.map(row => 
    `${row.timestamp},"${row.datetime}",${row.temperature},${row.humidity},${row.soil_moisture_percent},${row.soil_moisture_raw}`
  );

  const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", filename);
  document.body.appendChild(link);

  link.click();
  document.body.removeChild(link);
}
