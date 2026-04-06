"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import {
  Calendar,
  DollarSign,
  Users,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Play,
  FileText,
  Download
} from "lucide-react"

const currentPeriod = {
  name: "Q2 Marzo 2026",
  startDate: "2026-03-16",
  endDate: "2026-03-31",
  status: "ready",
}

const payrollSummary = {
  totalEmployees: 156,
  processed: 0,
  grossSalary: 3500000,
  bonuses: 450000,
  overtime: 180000,
  deductions: {
    afp: 100450,
    sfs: 106288,
    isr: 218750,
    loans: 125000,
    other: 15000,
  },
  netTotal: 3584512,
}

const employees = [
  { id: 1, name: "Maria Garcia", department: "RRHH", grossSalary: 85000, deductions: 12750, netSalary: 72250, status: "pending" },
  { id: 2, name: "Juan Martinez", department: "Tecnologia", grossSalary: 75000, deductions: 11250, netSalary: 63750, status: "pending" },
  { id: 3, name: "Ana Rodriguez", department: "Finanzas", grossSalary: 55000, deductions: 8250, netSalary: 46750, status: "pending" },
  { id: 4, name: "Carlos Perez", department: "Ventas", grossSalary: 45000, deductions: 6750, netSalary: 38250, status: "pending" },
  { id: 5, name: "Laura Sanchez", department: "Marketing", grossSalary: 50000, deductions: 7500, netSalary: 42500, status: "pending" },
]

const steps = [
  { id: 1, name: "Cargar Novedades", description: "Horas extra, bonos, comisiones", completed: true },
  { id: 2, name: "Calcular Nomina", description: "Aplicar formulas y deducciones", completed: true },
  { id: 3, name: "Revisar", description: "Verificar montos y ajustar", completed: false, current: true },
  { id: 4, name: "Aprobar", description: "Confirmacion final", completed: false },
  { id: 5, name: "Exportar", description: "Generar archivos de pago", completed: false },
]

export default function ProcesarPage() {
  const [selectedEmployees, setSelectedEmployees] = useState<number[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)

  const handleSelectAll = () => {
    if (selectedEmployees.length === employees.length) {
      setSelectedEmployees([])
    } else {
      setSelectedEmployees(employees.map(e => e.id))
    }
  }

  const handleProcess = () => {
    setIsProcessing(true)
    setProgress(0)
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsProcessing(false)
          return 100
        }
        return prev + 10
      })
    }, 300)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Procesar Nomina</h1>
          <p className="text-muted-foreground">Periodo: {currentPeriod.name}</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="gap-2 py-1.5">
            <Calendar className="h-4 w-4" />
            {new Date(currentPeriod.startDate).toLocaleDateString('es-DO')} - {new Date(currentPeriod.endDate).toLocaleDateString('es-DO')}
          </Badge>
        </div>
      </div>

      {/* Progress Steps */}
      <Card className="bg-card border-border">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    step.completed 
                      ? 'bg-accent text-accent-foreground' 
                      : step.current 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-secondary text-muted-foreground'
                  }`}>
                    {step.completed ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <span className="text-sm font-medium">{step.id}</span>
                    )}
                  </div>
                  <div className="mt-2 text-center">
                    <p className={`text-sm font-medium ${step.current ? 'text-primary' : 'text-foreground'}`}>
                      {step.name}
                    </p>
                    <p className="text-xs text-muted-foreground hidden md:block">{step.description}</p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 lg:w-24 h-0.5 mx-2 ${
                    step.completed ? 'bg-accent' : 'bg-border'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">{payrollSummary.totalEmployees}</p>
                <p className="text-xs text-muted-foreground">Empleados</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-chart-3/10 text-chart-3">
                <DollarSign className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">RD$ {(payrollSummary.grossSalary / 1000000).toFixed(1)}M</p>
                <p className="text-xs text-muted-foreground">Salario Bruto</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-destructive/10 text-destructive">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">RD$ {((payrollSummary.deductions.afp + payrollSummary.deductions.sfs + payrollSummary.deductions.isr) / 1000).toFixed(0)}K</p>
                <p className="text-xs text-muted-foreground">Deducciones</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent/10 text-accent">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">RD$ {(payrollSummary.netTotal / 1000000).toFixed(1)}M</p>
                <p className="text-xs text-muted-foreground">Neto a Pagar</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Processing Progress */}
      {isProcessing && (
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Procesando nomina...</span>
                <span className="text-sm text-muted-foreground">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Employee List */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Detalle por Empleado</CardTitle>
              <CardDescription>Selecciona los empleados a procesar</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2">
                <FileText className="h-4 w-4" />
                Ver Resumen
              </Button>
              <Button 
                className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
                onClick={handleProcess}
                disabled={isProcessing}
              >
                <Play className="h-4 w-4" />
                Procesar
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4">
                    <Checkbox 
                      checked={selectedEmployees.length === employees.length}
                      onCheckedChange={handleSelectAll}
                    />
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Empleado</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden md:table-cell">Departamento</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Salario Bruto</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground hidden lg:table-cell">Deducciones</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Neto</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Estado</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                    <td className="py-4 px-4">
                      <Checkbox 
                        checked={selectedEmployees.includes(employee.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedEmployees([...selectedEmployees, employee.id])
                          } else {
                            setSelectedEmployees(selectedEmployees.filter(id => id !== employee.id))
                          }
                        }}
                      />
                    </td>
                    <td className="py-4 px-4 font-medium text-foreground">{employee.name}</td>
                    <td className="py-4 px-4 hidden md:table-cell text-muted-foreground">{employee.department}</td>
                    <td className="py-4 px-4 text-right text-foreground">RD$ {employee.grossSalary.toLocaleString()}</td>
                    <td className="py-4 px-4 text-right hidden lg:table-cell text-destructive">-RD$ {employee.deductions.toLocaleString()}</td>
                    <td className="py-4 px-4 text-right font-medium text-accent">RD$ {employee.netSalary.toLocaleString()}</td>
                    <td className="py-4 px-4 text-center">
                      <Badge variant="secondary" className="gap-1">
                        <Clock className="h-3 w-3" />
                        Pendiente
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3">
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Exportar Borrador
        </Button>
        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
          <CheckCircle2 className="h-4 w-4" />
          Aprobar Nomina
        </Button>
      </div>
    </div>
  )
}
