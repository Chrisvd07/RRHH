"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Plus,
  Calendar,
  DollarSign,
  Users,
  CheckCircle2,
  Clock,
  AlertCircle,
  MoreHorizontal
} from "lucide-react"
import { formatDateRange, formatNumber } from "@/lib/format"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const periods = [
  {
    id: 1,
    name: "Q2 Marzo 2026",
    startDate: "2026-03-16",
    endDate: "2026-03-31",
    status: "processing",
    employees: 156,
    grossTotal: 4250000,
    netTotal: 3825000,
  },
  {
    id: 2,
    name: "Q1 Marzo 2026",
    startDate: "2026-03-01",
    endDate: "2026-03-15",
    status: "completed",
    employees: 156,
    grossTotal: 4200000,
    netTotal: 3780000,
  },
  {
    id: 3,
    name: "Q2 Febrero 2026",
    startDate: "2026-02-16",
    endDate: "2026-02-28",
    status: "completed",
    employees: 154,
    grossTotal: 4150000,
    netTotal: 3735000,
  },
  {
    id: 4,
    name: "Q1 Febrero 2026",
    startDate: "2026-02-01",
    endDate: "2026-02-15",
    status: "completed",
    employees: 154,
    grossTotal: 4100000,
    netTotal: 3690000,
  },
]

const stats = [
  { label: "Periodo Actual", value: "Q2 Marzo", icon: Calendar, color: "text-primary" },
  { label: "Empleados", value: "156", icon: Users, color: "text-accent" },
  { label: "Total Bruto", value: "RD$ 4.2M", icon: DollarSign, color: "text-chart-3" },
  { label: "Periodos 2026", value: "6", icon: CheckCircle2, color: "text-chart-1" },
]

export default function PeriodosPage() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <Badge className="bg-accent/10 text-accent gap-1">
            <CheckCircle2 className="h-3 w-3" />
            Completado
          </Badge>
        )
      case "processing":
        return (
          <Badge className="bg-chart-3/10 text-chart-3 gap-1">
            <Clock className="h-3 w-3" />
            En Proceso
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-muted text-muted-foreground gap-1">
            <AlertCircle className="h-3 w-3" />
            Pendiente
          </Badge>
        )
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Periodos de Nomina</h1>
          <p className="text-muted-foreground">Administra los periodos de pago</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
              <Plus className="h-4 w-4" />
              Nuevo Periodo
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Crear Nuevo Periodo</DialogTitle>
            </DialogHeader>
            <form className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="periodName">Nombre del Periodo</Label>
                <Input id="periodName" placeholder="Q1 Abril 2026" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Fecha Inicio</Label>
                  <Input id="startDate" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">Fecha Fin</Label>
                  <Input id="endDate" type="date" />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit" className="bg-primary text-primary-foreground">
                  Crear Periodo
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label} className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg bg-secondary ${stat.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-semibold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Periods List */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Historial de Periodos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Periodo</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden md:table-cell">Fechas</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden lg:table-cell">Empleados</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Total Bruto</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden lg:table-cell">Total Neto</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Estado</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {periods.map((period) => (
                  <tr key={period.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Calendar className="h-4 w-4 text-primary" />
                        </div>
                        <span className="font-medium text-foreground">{period.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 hidden md:table-cell text-muted-foreground">
                      {formatDateRange(period.startDate, period.endDate)}
                    </td>
                    <td className="py-4 px-4 hidden lg:table-cell text-foreground">
                      {period.employees}
                    </td>
                    <td className="py-4 px-4 font-medium text-foreground">
                      RD$ {formatNumber(period.grossTotal)}
                    </td>
                    <td className="py-4 px-4 hidden lg:table-cell text-accent font-medium">
                      RD$ {formatNumber(period.netTotal)}
                    </td>
                    <td className="py-4 px-4">
                      {getStatusBadge(period.status)}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Ver Detalle</DropdownMenuItem>
                          <DropdownMenuItem>Procesar</DropdownMenuItem>
                          <DropdownMenuItem>Exportar PDF</DropdownMenuItem>
                          <DropdownMenuItem>Exportar Excel</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
