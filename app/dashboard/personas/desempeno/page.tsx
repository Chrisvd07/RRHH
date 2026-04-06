"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useAuth } from "@/lib/auth-context"
import { 
  Plus, 
  Search, 
  TrendingUp,
  Star,
  Target,
  Award,
  Calendar,
  CheckCircle,
  Clock,
  BarChart3,
  Shield,
  User
} from "lucide-react"

interface Employee {
  id: string
  name: string
  position: string
  department: string
  avatar?: string
  overallScore: number
  lastReview: string
  nextReview: string
  goals: { completed: number; total: number }
}

interface Goal {
  id: string
  title: string
  description: string
  progress: number
  dueDate: string
  status: "in_progress" | "completed" | "overdue"
}

const mockEmployees: Employee[] = [
  {
    id: "1",
    name: "Juan Martinez",
    position: "Desarrollador Senior",
    department: "Tecnologia",
    overallScore: 92,
    lastReview: "Enero 2026",
    nextReview: "Abril 2026",
    goals: { completed: 4, total: 5 }
  },
  {
    id: "2",
    name: "Maria Lopez",
    position: "Disenadora UX",
    department: "Tecnologia",
    overallScore: 88,
    lastReview: "Febrero 2026",
    nextReview: "Mayo 2026",
    goals: { completed: 3, total: 4 }
  },
  {
    id: "3",
    name: "Carlos Reyes",
    position: "Analista de RRHH",
    department: "Recursos Humanos",
    overallScore: 85,
    lastReview: "Diciembre 2025",
    nextReview: "Marzo 2026",
    goals: { completed: 2, total: 3 }
  },
  {
    id: "4",
    name: "Ana Garcia",
    position: "Contadora",
    department: "Finanzas",
    overallScore: 90,
    lastReview: "Enero 2026",
    nextReview: "Abril 2026",
    goals: { completed: 5, total: 5 }
  },
]

const mockGoals: Goal[] = [
  {
    id: "1",
    title: "Completar certificacion AWS",
    description: "Obtener la certificacion AWS Solutions Architect",
    progress: 75,
    dueDate: "2026-04-30",
    status: "in_progress"
  },
  {
    id: "2",
    title: "Mejorar tiempo de respuesta",
    description: "Reducir el tiempo de respuesta a tickets en un 20%",
    progress: 100,
    dueDate: "2026-03-15",
    status: "completed"
  },
  {
    id: "3",
    title: "Capacitar al equipo",
    description: "Realizar 3 sesiones de capacitacion en nuevas tecnologias",
    progress: 33,
    dueDate: "2026-03-01",
    status: "overdue"
  },
  {
    id: "4",
    title: "Documentar procesos",
    description: "Crear documentacion tecnica de todos los proyectos",
    progress: 50,
    dueDate: "2026-05-15",
    status: "in_progress"
  },
]

export default function DesempenoPage() {
  const { user, hasPermission } = useAuth()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [isNewGoalOpen, setIsNewGoalOpen] = useState(false)
  const [isNewReviewOpen, setIsNewReviewOpen] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)

  // Verificar permiso
  if (!hasPermission("desempeno", "canView")) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-4">
        <Shield className="h-16 w-16 text-muted-foreground" />
        <h2 className="text-xl font-semibold text-foreground">Acceso Restringido</h2>
        <p className="text-muted-foreground text-center max-w-md">
          No tienes permisos para acceder al modulo de desempeno.
        </p>
        <Button onClick={() => router.push("/dashboard")}>
          Volver al Dashboard
        </Button>
      </div>
    )
  }

  const canCreate = hasPermission("desempeno", "canCreate")
  const canApprove = hasPermission("desempeno", "canApprove")
  const isEmployee = user?.role === "empleado"

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-emerald-600"
    if (score >= 75) return "text-blue-600"
    if (score >= 60) return "text-amber-600"
    return "text-red-600"
  }

  const getGoalStatusBadge = (status: Goal["status"]) => {
    const styles = {
      in_progress: "bg-blue-100 text-blue-800",
      completed: "bg-emerald-100 text-emerald-800",
      overdue: "bg-red-100 text-red-800",
    }
    const labels = {
      in_progress: "En progreso",
      completed: "Completado",
      overdue: "Vencido",
    }
    return <Badge className={styles[status]}>{labels[status]}</Badge>
  }

  const filteredEmployees = mockEmployees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Desempeno</h1>
          <p className="text-muted-foreground">
            {isEmployee ? "Revisa tu desempeno y objetivos" : "Gestiona evaluaciones y objetivos del equipo"}
          </p>
        </div>
        {canCreate && (
          <div className="flex gap-2">
            <Dialog open={isNewGoalOpen} onOpenChange={setIsNewGoalOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <Target className="h-4 w-4 mr-2" />
                  Nuevo Objetivo
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Crear Nuevo Objetivo</DialogTitle>
                  <DialogDescription>Define un nuevo objetivo para un colaborador</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Colaborador</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar colaborador" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockEmployees.map(emp => (
                          <SelectItem key={emp.id} value={emp.id}>{emp.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="goalTitle">Titulo del objetivo</Label>
                    <Input id="goalTitle" placeholder="Ej: Completar certificacion" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="goalDescription">Descripcion</Label>
                    <Textarea id="goalDescription" placeholder="Describe el objetivo..." rows={3} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="goalDueDate">Fecha limite</Label>
                    <Input id="goalDueDate" type="date" />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsNewGoalOpen(false)}>Cancelar</Button>
                  <Button onClick={() => setIsNewGoalOpen(false)}>Crear Objetivo</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Dialog open={isNewReviewOpen} onOpenChange={setIsNewReviewOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Nueva Evaluacion
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg">
                <DialogHeader>
                  <DialogTitle>Crear Evaluacion de Desempeno</DialogTitle>
                  <DialogDescription>Evalua el desempeno de un colaborador</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Colaborador</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar colaborador" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockEmployees.map(emp => (
                          <SelectItem key={emp.id} value={emp.id}>{emp.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Productividad (1-10)</Label>
                      <Select>
                        <SelectTrigger><SelectValue placeholder="Puntaje" /></SelectTrigger>
                        <SelectContent>
                          {[1,2,3,4,5,6,7,8,9,10].map(n => (
                            <SelectItem key={n} value={String(n)}>{n}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Trabajo en equipo (1-10)</Label>
                      <Select>
                        <SelectTrigger><SelectValue placeholder="Puntaje" /></SelectTrigger>
                        <SelectContent>
                          {[1,2,3,4,5,6,7,8,9,10].map(n => (
                            <SelectItem key={n} value={String(n)}>{n}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Comunicacion (1-10)</Label>
                      <Select>
                        <SelectTrigger><SelectValue placeholder="Puntaje" /></SelectTrigger>
                        <SelectContent>
                          {[1,2,3,4,5,6,7,8,9,10].map(n => (
                            <SelectItem key={n} value={String(n)}>{n}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Liderazgo (1-10)</Label>
                      <Select>
                        <SelectTrigger><SelectValue placeholder="Puntaje" /></SelectTrigger>
                        <SelectContent>
                          {[1,2,3,4,5,6,7,8,9,10].map(n => (
                            <SelectItem key={n} value={String(n)}>{n}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Comentarios</Label>
                    <Textarea placeholder="Comentarios adicionales..." rows={3} />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsNewReviewOpen(false)}>Cancelar</Button>
                  <Button onClick={() => setIsNewReviewOpen(false)}>Guardar Evaluacion</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-100">
                <TrendingUp className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">89%</p>
                <p className="text-sm text-muted-foreground">Promedio General</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100">
                <Target className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">{mockGoals.length}</p>
                <p className="text-sm text-muted-foreground">Objetivos Activos</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-100">
                <Clock className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">3</p>
                <p className="text-sm text-muted-foreground">Evaluaciones Pendientes</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-100">
                <Award className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">5</p>
                <p className="text-sm text-muted-foreground">Top Performers</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue={isEmployee ? "my-goals" : "team"} className="space-y-4">
        <TabsList>
          {isEmployee && <TabsTrigger value="my-goals">Mis Objetivos</TabsTrigger>}
          {isEmployee && <TabsTrigger value="my-reviews">Mis Evaluaciones</TabsTrigger>}
          {!isEmployee && <TabsTrigger value="team">Equipo</TabsTrigger>}
          {!isEmployee && <TabsTrigger value="goals">Objetivos</TabsTrigger>}
          {!isEmployee && <TabsTrigger value="reviews">Evaluaciones</TabsTrigger>}
        </TabsList>

        {/* Team Tab (for supervisors/admins) */}
        {!isEmployee && (
          <TabsContent value="team" className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar colaboradores..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 max-w-sm"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredEmployees.map((emp) => (
                <Card key={emp.id} className="hover:border-primary/50 transition-colors cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <span className="text-lg font-semibold text-primary">
                          {emp.name.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-medium text-foreground truncate">{emp.name}</h3>
                            <p className="text-sm text-muted-foreground">{emp.position}</p>
                          </div>
                          <div className={`text-2xl font-bold ${getScoreColor(emp.overallScore)}`}>
                            {emp.overallScore}
                          </div>
                        </div>
                        <div className="mt-3 flex items-center justify-between text-sm">
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Target className="h-4 w-4" />
                            <span>{emp.goals.completed}/{emp.goals.total} objetivos</span>
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>Prox: {emp.nextReview}</span>
                          </div>
                        </div>
                        <Progress value={(emp.goals.completed / emp.goals.total) * 100} className="mt-2 h-1.5" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        )}

        {/* Goals Tab */}
        <TabsContent value={isEmployee ? "my-goals" : "goals"} className="space-y-4">
          <div className="space-y-4">
            {mockGoals.map((goal) => (
              <Card key={goal.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="font-medium text-foreground">{goal.title}</h3>
                        {getGoalStatusBadge(goal.status)}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{goal.description}</p>
                      <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          Fecha limite: {goal.dueDate}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-foreground">{goal.progress}%</p>
                      <p className="text-xs text-muted-foreground">Progreso</p>
                    </div>
                  </div>
                  <Progress value={goal.progress} className="mt-3" />
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Reviews Tab */}
        <TabsContent value={isEmployee ? "my-reviews" : "reviews"} className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Historial de Evaluaciones</CardTitle>
              <CardDescription>Evaluaciones de desempeno realizadas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { period: "Q1 2026", date: "Enero 2026", score: 92, reviewer: "Maria Rodriguez" },
                  { period: "Q4 2025", date: "Octubre 2025", score: 88, reviewer: "Maria Rodriguez" },
                  { period: "Q3 2025", date: "Julio 2025", score: 85, reviewer: "Carlos Mendez" },
                ].map((review, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-secondary/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <BarChart3 className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Evaluacion {review.period}</p>
                        <p className="text-sm text-muted-foreground">
                          {review.date} - por {review.reviewer}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className={`text-2xl font-bold ${getScoreColor(review.score)}`}>
                        {review.score}
                      </div>
                      <Button variant="outline" size="sm">Ver detalle</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
