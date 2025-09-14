"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ShoppingCart, Package, Users, DollarSign } from "lucide-react"

export function AdminStats() {
  // Mock stats data
  const stats = [
    {
      title: "Total Revenue",
      value: "$12,345",
      icon: DollarSign,
      change: "+12.5%",
    },
    {
      title: "Total Orders",
      value: "156",
      icon: ShoppingCart,
      change: "+8.2%",
    },
    {
      title: "Products",
      value: "24",
      icon: Package,
      change: "+2",
    },
    {
      title: "Customers",
      value: "89",
      icon: Users,
      change: "+15.3%",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">{stat.change}</span> from last month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
