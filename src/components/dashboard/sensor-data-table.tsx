"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { SensorData } from "@/lib/types"

interface SensorDataTableProps {
    data: SensorData[]
}

export default function SensorDataTable({ data }: SensorDataTableProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Sensor Log</CardTitle>
                <CardDescription>A complete log of all sensor readings for the selected period.</CardDescription>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[400px] rounded-md border">
                    <Table>
                        <TableHeader className="sticky top-0 bg-background">
                            <TableRow>
                                <TableHead>Date & Time</TableHead>
                                <TableHead className="text-right">Temperature (°C)</TableHead>
                                <TableHead className="text-right">Humidity (%)</TableHead>
                                <TableHead className="text-right">Soil Moisture (%)</TableHead>
                                <TableHead className="text-right">Soil Moisture (Raw)</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {data.map((reading) => (
                                <TableRow key={reading.timestamp}>
                                    <TableCell className="font-medium">{reading.datetime}</TableCell>
                                    <TableCell className="text-right">{reading.temperature.toFixed(2)}</TableCell>
                                    <TableCell className="text-right">{reading.humidity.toFixed(2)}</TableCell>
                                    <TableCell className="text-right">{reading.soil_moisture_percent.toFixed(2)}</TableCell>
                                    <TableCell className="text-right">{reading.soil_moisture_raw}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </ScrollArea>
            </CardContent>
        </Card>
    )
}
