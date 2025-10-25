"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatCardProps {
    icon: LucideIcon
    title: string
    value: string
    unit: string
}

export default function StatCard({ icon: Icon, title, value, unit }: StatCardProps) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">
                    {value}
                    <span className="text-sm font-normal text-muted-foreground">{unit}</span>
                </div>
                <p className="text-xs text-muted-foreground">
                    Latest reading
                </p>
            </CardContent>
        </Card>
    )
}
