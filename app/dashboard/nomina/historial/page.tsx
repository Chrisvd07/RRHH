"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Search,
  Download,
  FileText,
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Filter
} from "lucide-react"

const payrollHistory = [
  {
    id: 1,
    period: "Q2 Marzo 2026",
    date: "2026-03-31",
    employees: 156,
    grossTotal: 4250000,
    deductions: 552488,
    netTotal: 3697512,
    status: "paid",
    change: 2.4,
  },
  {
    id: 2,
    period: "Q1 Marzo 2026",
    date: "2026-03-15",
    employees: 156,
    grossTotal: 4200000,
    deductions: 546000,
    netTotal: 3654000,
    status: "paid",
    change: 1.2,
  },
  {
    id: 3,
    period: "Q2 Febrero 2026",
    date: "2026-02-28",
    employees: 154,
    grossTotal: 4150000,
    deductions: 539500,
    netTotal: 3610500,
    status: "paid",
    change: 0.8,
  },
  {
    id: 4,
    period: "Q1 Febrero 2026",
    date: "2026-02-15",
    employees: 154,
    grossTotal: 4100000,
    deductions: 533000,
    netTotal: 3567000,
    status: "paid",
    change: -0.5,
  },
  {
    id: 5,
    period: "Q2 Enero 2026",
    date: "2026-01-31",
    employees: 152,
    grossTotal: 4120000,
    deductions: 535600,
    netTotal: 3584400,
    status: "paid",
    change: 1.5,
  },
  {
    id: 6,
    period: "Q1 Enero 2026",
    date: "2026-01-15",
    employees: 152,
    grossTotal: 4060000,
    deductions: 527800,
    netTotal: 3532200,
    status: "paid",
    change: 0.3,
  },
]

const yearSummary = {
  totalPaid: 24880000,
  totalDeductions: 3234388,
  avgPerPeriod: 4146666,
  growth: 4.2,
}

export default function HistorialPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Historial de Nomina</h1>
          <p className="text-muted-foreground">Registro completo de pagos realizados</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Exportar Historial
        </Button>
      </div>

      {/* Year Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <DollarSign className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">RD$ {(yearSummary.totalPaid / 1000000).toFixed(1)}M</p>
                <p className="text-xs text-muted-foreground">Total Pagado 2026</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-destructive/10 text-destructive">
                <TrendingDown className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">RD$ {(yearSummary.totalDeductions / 1000000).toFixed(1)}M</p>
                <p className="text-xs text-muted-foreground">Total Deducciones</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-chart-3/10 text-chart-3">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">RD$ {(yearSummary.avgPerPeriod / 1000000).toFixed(1)}M</p>
                <p className="text-xs text-muted-foreground">Promedio/Periodo</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent/10 text-accent">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">+{yearSummary.growth}%</p>
                <p className="text-xs text-muted-foreground">Crecimiento YTD</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="bg-card border-border">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por periodo..."
                className="pl-9 bg-background"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                Filtrar
              </Button>
              <Button variant="outline" className="gap-2">
                <Calendar className="h-4 w-4" />
                2026
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* History Table */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Pagos Realizados</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Periodo</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden md:table-cell">Fecha</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground hidden lg:table-cell">Empleados</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Total Bruto</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground hidden lg:table-cell">Deducciones</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Neto</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground hidden md:table-cell">Var.</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {payrollHistory.map((record) => (
                  <tr key={record.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-accent/10">
                          <FileText className="h-4 w-4 text-accent" />
                        </div>
                        <span className="font-medium text-foreground">{record.period}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 hidden md:table-cell text-muted-foreground">
                      {new Date(record.date).toLocaleDateString('es-DO')}
                    </td>
                    <td className="py-4 px-4 text-right hidden lg:table-cell text-foreground">
                      {record.employees}
                    </td>
                    <td className="py-4 px-4 text-right text-foreground">
                      RD$ {record.grossTotal.toLocaleString()}
                    </td>
                    <td className="py-4 px-4 text-right hidden lg:table-cell text-destructive">
                      -RD$ {record.deductions.toLocaleString()}
                    </td>
                    <td className="py-4 px-4 text-right font-medium text-accent">
                      RD$ {record.netTotal.toLocaleString()}
                    </td>
                    <td className="py-4 px-4 text-right hidden md:table-cell">
                      <span className={`flex items-center justify-end gap-1 ${record.change >= 0 ? 'text-accent' : 'text-destructive'}`}>
                        {record.change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                        {Math.abs(record.change)}%
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Button variant="ghost" size="sm" className="gap-1">
                        <Download className="h-4 w-4" />
                        PDF
                      </Button>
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
