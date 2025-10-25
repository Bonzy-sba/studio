"use client"

import * as React from "react"
import { AreaChart, CalendarDays, Download, Droplets, Leaf, Loader2, Plug, Power, Thermometer } from "lucide-react"
import { DateRange } from "react-day-picker"
import { addDays, format, subDays } from "date-fns"

import { SensorData } from "@/lib/types"
import { generateInitialSensorData, generateNextSensorDataPoint } from "@/lib/mock-data"
import { exportToCsv } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import StatCard from "@/components/dashboard/stat-card"
import SensorCharts from "@/components/dashboard/sensor-charts"
import SensorDataTable from "@/components/dashboard/sensor-data-table"
import { Icons } from "@/components/icons"
import { DateRangePicker } from "@/components/ui/date-range-picker"

export default function DashboardPage() {
  const { toast } = useToast()
  const [projectId, setProjectId] = React.useState("sensorsight-demo")
  const [isConnecting, setIsConnecting] = React.useState(false)
  const [isConnected, setIsConnected] = React.useState(false)
  const [allData, setAllData] = React.useState<SensorData[]>([])
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: subDays(new Date(), 7),
    to: new Date(),
  })

  // Mock Firebase connection
  const handleConnect = () => {
    if (!projectId) {
      toast({
        title: "Project ID required",
        description: "Please enter a Firebase project ID to connect.",
        variant: "destructive",
      })
      return
    }
    setIsConnecting(true)
    setTimeout(() => {
      setIsConnecting(false)
      setIsConnected(true)
      setAllData(generateInitialSensorData(100))
      toast({
        title: "Connection Established",
        description: `Successfully connected to project: ${projectId}`,
      })
    }, 1500)
  }

  const handleDisconnect = () => {
    setIsConnected(false)
    setAllData([])
    setProjectId("sensorsight-demo")
    toast({
      title: "Disconnected",
      description: "You have been disconnected from the Firebase project.",
    })
  }
  
  // Mock real-time data stream
  React.useEffect(() => {
    if (isConnected) {
      const interval = setInterval(() => {
        setAllData(prevData => [generateNextSensorDataPoint(prevData[0]), ...prevData])
      }, 3000) // Add new data every 3 seconds

      return () => clearInterval(interval)
    }
  }, [isConnected])

  const filteredData = React.useMemo(() => {
    if (!date?.from || !date?.to) return allData
    return allData.filter(d => {
      const dataDate = new Date(d.timestamp)
      return dataDate >= date.from! && dataDate <= date.to!
    })
  }, [allData, date])

  const latestData = filteredData.length > 0 ? filteredData[0] : null

  const handleExport = () => {
    exportToCsv(filteredData, `sensorsight-data-${format(new Date(), 'yyyy-MM-dd')}.csv`)
    toast({
      title: "Export Started",
      description: "Your data is being downloaded as a CSV file.",
    })
  }

  // Mock AI summarization
  const handleSummarize = () => {
    if (filteredData.length === 0) {
      toast({
        title: "Not enough data",
        description: "There is no data in the selected range to summarize.",
        variant: "destructive",
      })
      return
    }
    
    toast({
      title: "Analyzing trends...",
      description: "The AI is summarizing your sensor data.",
    });

    setTimeout(() => {
      const avgTemp = filteredData.reduce((acc, d) => acc + d.temperature, 0) / filteredData.length
      const maxMoisture = Math.max(...filteredData.map(d => d.soil_moisture_percent))
      const trend = avgTemp > 25 ? "a warming trend" : "stable temperatures"

      toast({
        title: "Sensor Data Summary",
        description: `Analysis complete: Data shows an average temperature of ${avgTemp.toFixed(1)}°C and ${trend}. The peak soil moisture was ${maxMoisture.toFixed(1)}%.`,
        duration: 9000,
      })
    }, 2000)
  }
  
  if (!isConnected) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md shadow-2xl">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Icons.logo className="h-8 w-8" />
            </div>
            <CardTitle className="text-3xl font-bold">SensorSight</CardTitle>
            <CardDescription>Enter your Firebase Project ID to begin.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Input
                placeholder="e.g., my-firebase-project"
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                disabled={isConnecting}
              />
              <Button onClick={handleConnect} className="w-full" disabled={isConnecting}>
                {isConnecting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <Plug className="mr-2 h-4 w-4" /> Connect
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 sm:px-6">
        <div className="flex items-center gap-2 font-semibold">
            <Icons.logo className="h-6 w-6 text-primary" />
            <span className="text-xl">SensorSight</span>
        </div>
        <div className="ml-auto flex items-center gap-4">
            <DateRangePicker date={date} setDate={setDate} />
            <Button variant="outline" size="sm" onClick={handleSummarize}>Analyze Trends</Button>
            <Button variant="outline" size="sm" onClick={handleExport}><Download className="mr-2 h-4 w-4" /> Export CSV</Button>
            <Button variant="destructive" size="sm" onClick={handleDisconnect}><Power className="mr-2 h-4 w-4" /> Disconnect</Button>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 sm:px-8 sm:py-6">
        <section>
          <div className="grid gap-4 md:grid-cols-3">
            {latestData ? (
              <>
                <StatCard icon={Thermometer} title="Temperature" value={latestData.temperature.toFixed(1)} unit="°C" />
                <StatCard icon={Droplets} title="Humidity" value={latestData.humidity.toFixed(1)} unit="%" />
                <StatCard icon={Leaf} title="Soil Moisture" value={latestData.soil_moisture_percent.toFixed(1)} unit="%" />
              </>
            ) : (
              <>
                <Skeleton className="h-[126px] w-full" />
                <Skeleton className="h-[126px] w-full" />
                <Skeleton className="h-[126px] w-full" />
              </>
            )}
          </div>
        </section>
        <section className="grid gap-4 md:grid-cols-1 lg:grid-cols-2">
            {filteredData.length > 0 ? (
                <SensorCharts data={filteredData} />
            ) : (
                <>
                    <Skeleton className="h-[350px] w-full" />
                    <Skeleton className="h-[350px] w-full" />
                </>
            )}
        </section>
        <section>
            {filteredData.length > 0 ? (
                <SensorDataTable data={filteredData} />
            ) : (
                 <Card>
                    <CardHeader>
                        <CardTitle>Sensor Log</CardTitle>
                        <CardDescription>All sensor readings will appear here.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Skeleton className="h-[400px] w-full" />
                    </CardContent>
                </Card>
            )}
        </section>
      </main>
    </div>
  )
}
