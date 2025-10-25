"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { SensorData } from "@/lib/types"
import { format } from "date-fns"
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts"

interface SensorChartsProps {
  data: SensorData[]
}

export default function SensorCharts({ data }: SensorChartsProps) {
  const chartData = data.map(d => ({
    ...d,
    time: format(new Date(d.timestamp), "HH:mm"),
  })).reverse() // Reverse for chronological order in chart

  const temperatureHumidityConfig = {
    temperature: { label: "Temperature (°C)", color: "hsl(var(--chart-1))" },
    humidity: { label: "Humidity (%)", color: "hsl(var(--chart-2))" },
  }

  const soilMoistureConfig = {
    soil_moisture_percent: { label: "Soil Moisture (%)", color: "hsl(var(--chart-1))" },
  }
  
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Temperature & Humidity</CardTitle>
          <CardDescription>Real-time readings from the environment sensor.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={temperatureHumidityConfig} className="h-[250px] w-full">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="fillTemperature" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-temperature)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--color-temperature)" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="fillHumidity" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-humidity)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--color-humidity)" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="time" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis yAxisId="left" orientation="left" stroke="#888888" fontSize={12} />
              <YAxis yAxisId="right" orientation="right" stroke="#888888" fontSize={12} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
              <Area
                dataKey="temperature"
                type="natural"
                fill="url(#fillTemperature)"
                stroke="var(--color-temperature)"
                stackId="a"
                yAxisId="left"
              />
              <Area
                dataKey="humidity"
                type="natural"
                fill="url(#fillHumidity)"
                stroke="var(--color-humidity)"
                stackId="b"
                yAxisId="right"
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Soil Moisture</CardTitle>
          <CardDescription>Real-time soil moisture percentage.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={soilMoistureConfig} className="h-[250px] w-full">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="fillSoilMoisture" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-soil_moisture_percent)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--color-soil_moisture_percent)" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="time" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis stroke="#888888" fontSize={12} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
              <Area
                dataKey="soil_moisture_percent"
                type="natural"
                fill="url(#fillSoilMoisture)"
                stroke="var(--color-soil_moisture_percent)"
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </>
  )
}
