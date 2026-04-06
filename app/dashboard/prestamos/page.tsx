"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Plus,
  Search,
  DollarSign,
  Users,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  MoreHorizontal,
  Calculator,
  Calendar,
  Percent
} from "lucide-react"

const loans = [
  {
    id: 1,
    employee: "Maria Garcia",
    department: "RRHH",
    amount: 100000,
    balance: 75000,
    monthlyPayment: 8500,
    interestRate: 12,
    term: 12,
    remainingTerm: 9,
    status: "active",
    startDate: "2026-01-15",
    avatar: "MG"
  },
  {
    id: 2,
    employee: "Juan Martinez",
    department: "Tecnologia",
    amount: 50000,
    balance: 25000,
    monthlyPayment: 4400,
    interestRate: 10,
    term: 12,
    remainingTerm: 6,
    status: "active",
    startDate: "2025-10-01",
    avatar: "JM"
  },
  {
    id: 3,
    employee: "Carlos Perez",
    department: "Ventas",
    amount: 30000,
    balance: 0,
    monthlyPayment: 2650,
    interestRate: 10,
    term: 12,
    remainingTerm: 0,
    status: "completed",
    startDate: "2025-04-01",
    avatar: "CP"
  },
  {
    id: 4,
    employee: "Ana Rodriguez",
    department: "Finanzas",
    amount: 80000,
    balance: 80000,
    monthlyPayment: 7000,
    interestRate: 12,
    term: 12,
    remainingTerm: 12,
    status: "pending",
    startDate: "2026-04-01",
    avatar: "AR"
  },
]

const advances = [
  {
    id: 1,
    employee: "Laura Sanchez",
    department: "Marketing",
    amount: 15000,
    status: "pending",
    requestDate: "2026-03-28",
    avatar: "LS"
  },
  {
    id: 2,
    employee: "Pedro Diaz",
    department: "RRHH",
    amount: 10000,
    status: "approved",
    requestDate: "2026-03-25",
    avatar: "PD"
  },
  {
    id: 3,
    employee: "Elena Vargas",
    department: "Ventas",
    amount: 8000,
    status: "completed",
    requestDate: "2026-03-15",
    avatar: "EV"
  },
]

const stats = [
  { label: "Prestamos Activos", value: "18", icon: DollarSign, color: "text-primary" },
  { label: "Monto Total", value: "RD$ 1.2M", icon: TrendingUp, color: "text-accent" },
  { label: "Empleados", value: "15", icon: Users, color: "text-chart-3" },
  { label: "Tasa Promedio", value: "11%", icon: Percent, color: "text-chart-1" },
]

export default function PrestamosPage() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [loanAmount, setLoanAmount] = useState("")
  const [loanTerm, setLoanTerm] = useState("12")
  const [loanRate, setLoanRate] = useState("12")

  const calculateMonthlyPayment = () => {
    const principal = parseFloat(loanAmount) || 0
    const rate = parseFloat(loanRate) / 100 / 12
    const n = parseInt(loanTerm) || 12
    if (principal === 0) return 0
    const payment = (principal * rate * Math.pow(1 + rate, n)) / (Math.pow(1 + rate, n) - 1)
    return Math.round(payment)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-accent/10 text-accent gap-1"><CheckCircle2 className="h-3 w-3" />Activo</Badge>
      case "completed":
        return <Badge className="bg-muted text-muted-foreground gap-1"><CheckCircle2 className="h-3 w-3" />Completado</Badge>
      case "pending":
        return <Badge className="bg-chart-3/10 text-chart-3 gap-1"><Clock className="h-3 w-3" />Pendiente</Badge>
      case "approved":
        return <Badge className="bg-primary/10 text-primary gap-1"><CheckCircle2 className="h-3 w-3" />Aprobado</Badge>
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Prestamos y Avances</h1>
          <p className="text-muted-foreground">Gestiona prestamos y avances de nomina</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
              <Plus className="h-4 w-4" />
              Nuevo Prestamo
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Crear Nuevo Prestamo</DialogTitle>
            </DialogHeader>
            <form className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="employee">Empleado</Label>
                <Input id="employee" placeholder="Buscar empleado..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Monto (RD$)</Label>
                  <Input 
                    id="amount" 
                    type="number" 
                    placeholder="50000"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="term">Plazo (meses)</Label>
                  <Input 
                    id="term" 
                    type="number" 
                    placeholder="12"
                    value={loanTerm}
                    onChange={(e) => setLoanTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="rate">Tasa de Interes (%)</Label>
                <Input 
                  id="rate" 
                  type="number" 
                  placeholder="12"
                  value={loanRate}
                  onChange={(e) => setLoanRate(e.target.value)}
                />
              </div>
              
              {/* Calculator Preview */}
              {loanAmount && (
                <Card className="bg-secondary/50 border-0">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <Calculator className="h-5 w-5 text-primary" />
                      <span className="font-medium text-foreground">Calculo de Cuota</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Cuota Mensual</p>
                        <p className="text-xl font-semibold text-foreground">
                          RD$ {calculateMonthlyPayment().toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Total a Pagar</p>
                        <p className="text-xl font-semibold text-foreground">
                          RD$ {(calculateMonthlyPayment() * parseInt(loanTerm || "12")).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="flex justify-end gap-3 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit" className="bg-primary text-primary-foreground">
                  Crear Prestamo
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

      {/* Tabs */}
      <Tabs defaultValue="loans" className="space-y-4">
        <TabsList className="bg-secondary">
          <TabsTrigger value="loans">Prestamos</TabsTrigger>
          <TabsTrigger value="advances">Avances de Nomina</TabsTrigger>
        </TabsList>

        <TabsContent value="loans">
          {/* Search */}
          <Card className="bg-card border-border mb-4">
            <CardContent className="p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar prestamos..." className="pl-9 bg-background" />
              </div>
            </CardContent>
          </Card>

          {/* Loans List */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-lg">Prestamos Registrados</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {loans.map((loan) => (
                  <div key={loan.id} className="p-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-sm font-medium text-primary">{loan.avatar}</span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{loan.employee}</p>
                          <p className="text-sm text-muted-foreground">{loan.department}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(loan.status)}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Ver Detalle</DropdownMenuItem>
                            <DropdownMenuItem>Ver Amortizacion</DropdownMenuItem>
                            <DropdownMenuItem>Editar</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                    
                    <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground">Monto Original</p>
                        <p className="font-medium text-foreground">RD$ {loan.amount.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Balance</p>
                        <p className="font-medium text-foreground">RD$ {loan.balance.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Cuota Mensual</p>
                        <p className="font-medium text-foreground">RD$ {loan.monthlyPayment.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Plazo Restante</p>
                        <p className="font-medium text-foreground">{loan.remainingTerm} / {loan.term} meses</p>
                      </div>
                    </div>

                    {loan.status === "active" && (
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-muted-foreground">Progreso de pago</span>
                          <span className="text-foreground">{Math.round((1 - loan.balance / loan.amount) * 100)}%</span>
                        </div>
                        <Progress value={(1 - loan.balance / loan.amount) * 100} className="h-2" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="advances">
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Avances de Nomina</CardTitle>
                  <CardDescription>Solicitudes de adelanto de salario</CardDescription>
                </div>
                <Button variant="outline" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Nuevo Avance
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Empleado</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden md:table-cell">Departamento</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Monto</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden md:table-cell">Fecha</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Estado</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {advances.map((advance) => (
                      <tr key={advance.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                              <span className="text-xs font-medium text-primary">{advance.avatar}</span>
                            </div>
                            <span className="font-medium text-foreground">{advance.employee}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 hidden md:table-cell text-muted-foreground">{advance.department}</td>
                        <td className="py-4 px-4 text-right font-medium text-foreground">RD$ {advance.amount.toLocaleString()}</td>
                        <td className="py-4 px-4 hidden md:table-cell text-muted-foreground">
                          {new Date(advance.requestDate).toLocaleDateString('es-DO')}
                        </td>
                        <td className="py-4 px-4">{getStatusBadge(advance.status)}</td>
                        <td className="py-4 px-4 text-right">
                          {advance.status === "pending" && (
                            <div className="flex justify-end gap-2">
                              <Button size="sm" variant="outline" className="text-destructive">
                                Rechazar
                              </Button>
                              <Button size="sm" className="bg-accent text-accent-foreground">
                                Aprobar
                              </Button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
