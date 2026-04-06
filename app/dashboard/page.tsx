"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Users,
  DollarSign,
  FileText,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  Calendar
} from "lucide-react"
import { SmartCalendarPro} from "@/components/calendar/smart-calendar"
import { AnnouncementManager } from "@/components/announcements/announcement-manager"
import { useAuth } from "@/lib/auth-context"
import { PresenceMonitor } from "@/components/security/presence-monitor"
import AnimatedContent from "@/components/animations/AnimatedContent"
import ScrollFloat from "@/components/animations/ScrollFloat"

interface UserSession {
  name: string
  company?: string
}

const stats = [
  {
    title: "Total Empleados",
    value: "156",
    change: "+12",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    title: "Nomina Mensual",
    value: "RD$ 4.2M",
    change: "+8.2%",
    changeType: "positive" as const,
    icon: DollarSign,
  },
  {
    title: "Solicitudes Pendientes",
    value: "23",
    change: "-5",
    changeType: "negative" as const,
    icon: FileText,
  },
  {
    title: "Prestamos Activos",
    value: "18",
    change: "+3",
    changeType: "positive" as const,
    icon: TrendingUp,
  },
]

const recentActivities = [
  {
    id: 1,
    type: "nomina",
    title: "Nomina Q1 Marzo 2026 procesada",
    description: "156 empleados - RD$ 2,150,000",
    time: "Hace 2 horas",
    status: "completed",
  },
  {
    id: 2,
    type: "solicitud",
    title: "Nueva solicitud de vacaciones",
    description: "Maria Garcia - 5 dias",
    time: "Hace 3 horas",
    status: "pending",
  },
  {
    id: 3,
    type: "prestamo",
    title: "Prestamo aprobado",
    description: "Juan Martinez - RD$ 50,000",
    time: "Hace 5 horas",
    status: "completed",
  },
  {
    id: 4,
    type: "empleado",
    title: "Nuevo empleado registrado",
    description: "Carlos Rodriguez - Desarrollador",
    time: "Hace 1 dia",
    status: "completed",
  },
]

const upcomingTasks = [
  {
    id: 1,
    title: "Cierre de nomina Q2",
    date: "15 Abril",
    priority: "high",
  },
  {
    id: 2,
    title: "Declaracion TSS",
    date: "20 Abril",
    priority: "medium",
  },
  {
    id: 3,
    title: "Evaluaciones de desempeno",
    date: "30 Abril",
    priority: "low",
  },
]

export default function DashboardPage() {
  const [user, setUser] = useState<UserSession | null>(null)
  const { user: authUser } = useAuth()

  useEffect(() => {
    const session = localStorage.getItem("rrhh-session")
    if (session) {
      setUser(JSON.parse(session))
    }
  }, [])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-4 w-4 text-accent" />
      case "pending":
        return <Clock className="h-4 w-4 text-warning" />
      default:
        return <AlertCircle className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-destructive/10 text-destructive"
      case "medium":
        return "bg-warning/10 text-warning-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <ScrollFloat containerClassName="mb-1" textClassName="text-foreground">
            {`Bienvenido, ${user?.name || "Usuario"}`}
          </ScrollFloat>
          <p className="text-muted-foreground">
            {user?.company ? `${user.company} - ` : ""}
            Aqui tienes un resumen de tu sistema
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Calendar className="h-4 w-4" />
            Marzo 2026
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
            <DollarSign className="h-4 w-4" />
            Procesar Nomina
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <AnimatedContent key={stat.title} distance={50} duration={0.55} ease="power3.out">
              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className={`flex items-center gap-1 text-sm ${
                      stat.changeType === "positive" ? "text-accent" : "text-destructive"
                    }`}>
                      {stat.changeType === "positive" ? (
                        <ArrowUpRight className="h-4 w-4" />
                      ) : (
                        <ArrowDownRight className="h-4 w-4" />
                      )}
                      {stat.change}
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-2xl font-semibold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                  </div>
                </CardContent>
              </Card>
            </AnimatedContent>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">Actividad Reciente</CardTitle>
              <Button variant="ghost" size="sm" className="text-primary">
                Ver todo
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors"
                >
                  <div className="mt-0.5">
                    {getStatusIcon(activity.status)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{activity.title}</p>
                    <p className="text-sm text-muted-foreground">{activity.description}</p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {activity.time}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">Proximas Tareas</CardTitle>
              <Button variant="ghost" size="sm" className="text-primary">
                Ver todo
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary/30"
                >
                  <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{task.title}</p>
                      <p className="text-xs text-muted-foreground">{task.date}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                    {task.priority === "high" ? "Alta" : task.priority === "medium" ? "Media" : "Baja"}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Anuncios y Calendario */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendario */}
        <Card className="lg:col-span-2 bg-card border-border overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold">Calendario del Mes</CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <SmartCalendarPro />
          </CardContent>
        </Card>

        {/* Anuncios */}
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <AnnouncementManager 
              userId={authUser?.id || "default-user"} 
              isAdmin={authUser?.role === "admin" || authUser?.role === "rrhh"}
            />
          </CardContent>
        </Card>
      </div>

      <AnimatedContent distance={40} duration={0.5}>
        <PresenceMonitor />
      </AnimatedContent>

      {/* Quick Actions */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Acciones Rapidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <Users className="h-5 w-5 text-primary" />
              <span className="text-sm">Nuevo Empleado</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <DollarSign className="h-5 w-5 text-primary" />
              <span className="text-sm">Registrar Prestamo</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <span className="text-sm">Nueva Solicitud</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              <span className="text-sm">Ver Reportes</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
