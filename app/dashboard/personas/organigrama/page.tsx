"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, ZoomIn, ZoomOut } from "lucide-react"

interface OrgNode {
  id: number
  name: string
  position: string
  department: string
  avatar: string
  children?: OrgNode[]
}

const orgData: OrgNode = {
  id: 1,
  name: "Roberto Fernandez",
  position: "Director General",
  department: "Ejecutivo",
  avatar: "RF",
  children: [
    {
      id: 2,
      name: "Maria Garcia",
      position: "Gerente de RRHH",
      department: "Recursos Humanos",
      avatar: "MG",
      children: [
        { id: 6, name: "Ana Lopez", position: "Analista RRHH", department: "Recursos Humanos", avatar: "AL" },
        { id: 7, name: "Pedro Diaz", position: "Reclutador", department: "Recursos Humanos", avatar: "PD" },
      ]
    },
    {
      id: 3,
      name: "Carlos Mendez",
      position: "Director de Tecnologia",
      department: "Tecnologia",
      avatar: "CM",
      children: [
        { id: 8, name: "Juan Martinez", position: "Desarrollador Sr.", department: "Tecnologia", avatar: "JM" },
        { id: 9, name: "Laura Sanchez", position: "Disenadora UI/UX", department: "Tecnologia", avatar: "LS" },
        { id: 10, name: "Miguel Torres", position: "DevOps", department: "Tecnologia", avatar: "MT" },
      ]
    },
    {
      id: 4,
      name: "Sofia Ramirez",
      position: "Directora Financiera",
      department: "Finanzas",
      avatar: "SR",
      children: [
        { id: 11, name: "Ana Rodriguez", position: "Contadora", department: "Finanzas", avatar: "AR" },
        { id: 12, name: "Luis Herrera", position: "Tesorero", department: "Finanzas", avatar: "LH" },
      ]
    },
    {
      id: 5,
      name: "Diego Morales",
      position: "Director Comercial",
      department: "Ventas",
      avatar: "DM",
      children: [
        { id: 13, name: "Carlos Perez", position: "Ejecutivo Ventas", department: "Ventas", avatar: "CP" },
        { id: 14, name: "Elena Vargas", position: "Ejecutivo Ventas", department: "Ventas", avatar: "EV" },
      ]
    },
  ]
}

const departmentColors: Record<string, string> = {
  "Ejecutivo": "bg-chart-1",
  "Recursos Humanos": "bg-chart-2",
  "Tecnologia": "bg-primary",
  "Finanzas": "bg-chart-3",
  "Ventas": "bg-chart-5",
}

function OrgCard({ node, isRoot = false }: { node: OrgNode, isRoot?: boolean }) {
  return (
    <div className="flex flex-col items-center">
      <div className={`p-4 rounded-xl bg-card border-2 border-border hover:border-primary/50 transition-colors ${isRoot ? 'shadow-lg' : ''}`}>
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-full ${departmentColors[node.department] || 'bg-muted'} flex items-center justify-center text-white font-semibold`}>
            {node.avatar}
          </div>
          <div>
            <p className="font-semibold text-foreground">{node.name}</p>
            <p className="text-sm text-muted-foreground">{node.position}</p>
            <Badge variant="secondary" className="mt-1 text-xs">
              {node.department}
            </Badge>
          </div>
        </div>
      </div>
      
      {node.children && node.children.length > 0 && (
        <>
          <div className="w-px h-8 bg-border" />
          <div className="relative flex items-start">
            {node.children.length > 1 && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px bg-border" 
                style={{ width: `calc(100% - 120px)` }} 
              />
            )}
            <div className="flex gap-6">
              {node.children.map((child) => (
                <div key={child.id} className="flex flex-col items-center">
                  <div className="w-px h-8 bg-border" />
                  <OrgCard node={child} />
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default function OrganigramaPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Organigrama</h1>
          <p className="text-muted-foreground">Estructura organizacional de la empresa</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="icon">
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon">
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Legend */}
      <Card className="bg-card border-border">
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4">
            {Object.entries(departmentColors).map(([dept, color]) => (
              <div key={dept} className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${color}`} />
                <span className="text-sm text-muted-foreground">{dept}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Org Chart */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Estructura Organizacional</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto py-8">
            <div className="min-w-max flex justify-center">
              <OrgCard node={orgData} isRoot />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
