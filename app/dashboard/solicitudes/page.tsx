"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Plus,
  Search,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Palmtree,
  Stethoscope,
  Briefcase,
  Laptop,
  Filter
} from "lucide-react"

const requests = [
  {
    id: 1,
    employee: "Maria Garcia",
    type: "vacation",
    title: "Vacaciones de Semana Santa",
    description: "Solicito vacaciones para viajar con mi familia",
    startDate: "2026-04-10",
    endDate: "2026-04-17",
    days: 5,
    status: "pending",
    createdAt: "2026-03-25",
    avatar: "MG"
  },
  {
    id: 2,
    employee: "Juan Martinez",
    type: "permission",
    title: "Permiso para cita medica",
    description: "Necesito asistir a una cita medica programada",
    startDate: "2026-04-02",
    endDate: "2026-04-02",
    days: 1,
    status: "approved",
    createdAt: "2026-03-28",
    avatar: "JM"
  },
  {
    id: 3,
    employee: "Ana Rodriguez",
    type: "medical",
    title: "Licencia medica",
    description: "Recuperacion post-operatoria",
    startDate: "2026-03-20",
    endDate: "2026-04-05",
    days: 12,
    status: "approved",
    createdAt: "2026-03-19",
    avatar: "AR"
  },
  {
    id: 4,
    employee: "Carlos Perez",
    type: "equipment",
    title: "Solicitud de laptop",
    description: "Mi equipo actual presenta fallas frecuentes",
    startDate: "2026-03-30",
    endDate: null,
    days: null,
    status: "pending",
    createdAt: "2026-03-30",
    avatar: "CP"
  },
  {
    id: 5,
    employee: "Laura Sanchez",
    type: "vacation",
    title: "Vacaciones de verano",
    description: "Vacaciones anuales planificadas",
    startDate: "2026-07-01",
    endDate: "2026-07-15",
    days: 10,
    status: "rejected",
    createdAt: "2026-03-15",
    avatar: "LS"
  },
]

const stats = [
  { label: "Pendientes", value: "12", icon: Clock, color: "text-chart-3" },
  { label: "Aprobadas", value: "45", icon: CheckCircle2, color: "text-accent" },
  { label: "Rechazadas", value: "3", icon: XCircle, color: "text-destructive" },
  { label: "Este Mes", value: "18", icon: Calendar, color: "text-primary" },
]

const typeConfig = {
  vacation: { label: "Vacaciones", icon: Palmtree, color: "bg-chart-1/10 text-chart-1" },
  medical: { label: "Licencia Medica", icon: Stethoscope, color: "bg-destructive/10 text-destructive" },
  permission: { label: "Permiso", icon: Briefcase, color: "bg-chart-3/10 text-chart-3" },
  equipment: { label: "Equipo", icon: Laptop, color: "bg-primary/10 text-primary" },
}

export default function SolicitudesPage() {
  const { user } = useAuth()
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [filter, setFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  // Filtrar solicitudes según el rol del usuario
  const getDisplayRequests = () => {
    if (user?.role === "empleado") {
      // Mostrar solo las solicitudes del empleado actual
      return requests.filter(req => req.employee === user.name)
    }
    // Admin/RRHH/Supervisor ven todas
    return requests
  }

  const displayRequests = getDisplayRequests()

  const filteredRequests = displayRequests.filter(req => {
    const matchesFilter = filter === "all" || req.status === filter
    const matchesSearch = req.employee.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         req.title.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-accent/10 text-accent gap-1"><CheckCircle2 className="h-3 w-3" />Aprobada</Badge>
      case "pending":
        return <Badge className="bg-chart-3/10 text-chart-3 gap-1"><Clock className="h-3 w-3" />Pendiente</Badge>
      case "rejected":
        return <Badge className="bg-destructive/10 text-destructive gap-1"><XCircle className="h-3 w-3" />Rechazada</Badge>
      default:
        return null
    }
  }

  const getTypeInfo = (type: keyof typeof typeConfig) => {
    return typeConfig[type] || typeConfig.permission
  }

  const isEmployee = user?.role === "empleado"

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            {isEmployee ? "Mis Solicitudes" : "Solicitudes"}
          </h1>
          <p className="text-muted-foreground">
            {isEmployee ? "Gestiona tus solicitudes de permisos y licencias" : "Gestiona las solicitudes de tu equipo"}
          </p>
        </div>
        {isEmployee && (
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                <Plus className="h-4 w-4" />
                Nueva Solicitud
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Crear Nueva Solicitud</DialogTitle>
              </DialogHeader>
              <form className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Tipo de Solicitud</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vacation">Vacaciones</SelectItem>
                      <SelectItem value="permission">Permiso</SelectItem>
                      <SelectItem value="medical">Licencia Medica</SelectItem>
                      <SelectItem value="equipment">Solicitud de Equipo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="title">Titulo</Label>
                  <Input id="title" placeholder="Breve descripcion" />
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
                <div className="space-y-2">
                  <Label htmlFor="description">Descripcion</Label>
                  <Textarea id="description" placeholder="Detalles adicionales..." rows={3} />
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit" className="bg-primary text-primary-foreground">
                    Enviar Solicitud
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        )}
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
      <Tabs defaultValue="all" onValueChange={setFilter} className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <TabsList className="bg-secondary">
            <TabsTrigger value="all">Todas</TabsTrigger>
            <TabsTrigger value="pending">Pendientes</TabsTrigger>
            <TabsTrigger value="approved">Aprobadas</TabsTrigger>
            <TabsTrigger value="rejected">Rechazadas</TabsTrigger>
          </TabsList>
          <div className="flex-1">
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar solicitudes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-background"
              />
            </div>
          </div>
        </div>

        <TabsContent value={filter} className="mt-0">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-lg">Lista de Solicitudes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredRequests.map((request) => {
                  const typeInfo = getTypeInfo(request.type as keyof typeof typeConfig)
                  const TypeIcon = typeInfo.icon
                  return (
                    <div key={request.id} className="p-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                            <span className="text-sm font-medium text-primary">{request.avatar}</span>
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-medium text-foreground">{request.employee}</span>
                              <Badge variant="secondary" className={`gap-1 ${typeInfo.color}`}>
                                <TypeIcon className="h-3 w-3" />
                                {typeInfo.label}
                              </Badge>
                            </div>
                            <p className="text-sm text-foreground">{request.title}</p>
                            <p className="text-sm text-muted-foreground">{request.description}</p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              {request.days && (
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-3 w-3" />
                                  {request.days} dias ({request.startDate} - {request.endDate})
                                </span>
                              )}
                              <span>Creada: {new Date(request.createdAt).toLocaleDateString('es-DO')}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          {getStatusBadge(request.status)}
                          {request.status === "pending" && !isEmployee && (
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" className="text-destructive h-8">
                                Rechazar
                              </Button>
                              <Button size="sm" className="bg-accent text-accent-foreground h-8">
                                Aprobar
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
