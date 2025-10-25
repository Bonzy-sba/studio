# **App Name**: SensorSight Dashboard

## Core Features:

- Firebase Connection: Establish connection to Firebase using project ID provided in the input field.
- Real-time Chart Update: Auto-refresh line charts for soil moisture and temperature/humidity as new data arrives from firebase.
- Sensor Log Summarization: Use a tool to find trends in sensor data, so as to choose a time period over which the average moisture level or temperature exceeds some threshold. Notify the user.
- Sensor Data Display: Display real-time sensor readings in clear and concise stat cards at the top of the dashboard.
- Data Table Display: Show all sensor data readings in a scrollable table format, with the most recent readings at the top. Implement virtual scrolling for performance with large datasets.
- CSV Export: Provide functionality to export all sensor data to a CSV file with headers: timestamp, datetime, temperature, humidity, soil_moisture_percent, soil_moisture_raw.
- Date Range Filtering: Allow users to filter sensor data by date range to view specific time periods of interest.

## Style Guidelines:

- Primary color: Saturated turquoise (#30D5C8) to represent growth and sustainability.
- Background color: White (#FFFFFF) for a clean, modern look.
- Accent color: Black (#000000) for interactive elements and highlights.
- Body and headline font: 'PT Sans' (sans-serif) for readability and a modern feel.
- Use a set of modern, line-style icons to represent different sensor data types.
- Card-based layout using CSS Grid/Flexbox to organize data visualizations, stats, and controls effectively.
- Subtle transitions and loading animations to enhance user experience during data fetching and updates.