"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"
import {
  LayoutDashboard,
  Users,
  DollarSign,
  FileText,
  Calendar,
  CreditCard,
  BarChart3,
  Settings,
  ChevronLeft,
  X,
  Building2,
  Clock,
  UserCheck,
  TrendingUp,
  FileSpreadsheet,
  Shield,
  CalendarDays,
  ChevronDown,
  LucideIcon
} from "lucide-react"

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
  mobileOpen: boolean
  onMobileClose: () => void
}

interface NavItemType {
  name: string
  href?: string
  icon: LucideIcon
  permission?: string
  children?: NavItemType[]
}

const navigation: NavItemType[] = [
  { 
    name: "Dashboard", 
    href: "/dashboard", 
    icon: LayoutDashboard,
    permission: "dashboard"
  },
  { 
    name: "Calendario", 
    href: "/dashboard/calendario", 
    icon: CalendarDays,
    permission: "dashboard"
  },
  {
    name: "Personas",
    icon: Users,
    children: [
      { name: "Colaboradores", href: "/dashboard/personas/colaboradores", icon: Users, permission: "colaboradores" },
      { name: "Turnos", href: "/dashboard/personas/turnos", icon: Clock, permission: "turnos" },
      { name: "Organigrama", href: "/dashboard/personas/organigrama", icon: Building2, permission: "organigrama" },
      { name: "Contratacion", href: "/dashboard/personas/contratacion", icon: UserCheck, permission: "contratacion" },
      { name: "Desempeno", href: "/dashboard/personas/desempeno", icon: TrendingUp, permission: "desempeno" },
    ]
  },
  {
    name: "Nomina",
    icon: DollarSign,
    children: [
      { name: "Periodos", href: "/dashboard/nomina/periodos", icon: Calendar, permission: "periodos" },
      { name: "Procesar", href: "/dashboard/nomina/procesar", icon: FileSpreadsheet, permission: "procesar" },
      { name: "Historial", href: "/dashboard/nomina/historial", icon: FileText, permission: "historial" },
    ]
  },
  { 
    name: "Prestamos", 
    href: "/dashboard/prestamos", 
    icon: CreditCard,
    permission: "prestamos"
  },
  { 
    name: "Solicitudes", 
    href: "/dashboard/solicitudes", 
    icon: FileText,
    permission: "solicitudes"
  },
  { 
    name: "Declaraciones", 
    href: "/dashboard/declaraciones", 
    icon: FileSpreadsheet,
    permission: "declaraciones"
  },
  { 
    name: "Reportes", 
    href: "/dashboard/reportes", 
    icon: BarChart3,
    permission: "reportes"
  },
]

const bottomNavigation: NavItemType[] = [
  {
    name: "Configuracion",
    icon: Settings,
    children: [
      { name: "General", href: "/dashboard/configuracion", icon: Settings, permission: "configuracion" },
      { name: "Tasas y Retenciones", href: "/dashboard/configuracion/tasas", icon: DollarSign, permission: "tasas" },
      { name: "Roles y Permisos", href: "/dashboard/configuracion/roles", icon: Shield, permission: "roles" },
    ]
  }
]

export function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname()
  const { hasPermission, user } = useAuth()
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({})

  // Filtrar items basados en permisos
  const filterByPermission = (items: NavItemType[]): NavItemType[] => {
    return items
      .map(item => {
        if (item.children) {
          const filteredChildren = item.children.filter(child => 
            !child.permission || hasPermission(child.permission, "canView")
          )
          if (filteredChildren.length === 0) return null
          return { ...item, children: filteredChildren }
        }
        if (item.permission && !hasPermission(item.permission, "canView")) {
          return null
        }
        return item
      })
      .filter(Boolean) as NavItemType[]
  }

  const filteredNavigation = useMemo(() => filterByPermission(navigation), [hasPermission])
  const filteredBottomNavigation = useMemo(() => filterByPermission(bottomNavigation), [hasPermission])

  useEffect(() => {
    setExpandedMenus((prev) => {
      const next = { ...prev }
      let changed = false

      ;[...filteredNavigation, ...filteredBottomNavigation].forEach((item) => {
        if (!item.children) return
        const hasActiveChild = item.children.some((child) => child.href === pathname)
        if (hasActiveChild && !next[item.name]) {
          next[item.name] = true
          changed = true
        }
      })

      return changed ? next : prev
    })
  }, [filteredBottomNavigation, filteredNavigation, pathname])

  const toggleMenu = (key: string) => {
    setExpandedMenus((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const NavItem = ({ item, isChild = false }: { item: NavItemType, isChild?: boolean }) => {
    const isActive = item.href ? pathname === item.href : false
    const Icon = item.icon
    const hasChildren = 'children' in item && item.children

    if (hasChildren) {
      const isExpanded = expandedMenus[item.name] ?? false
      return (
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => !collapsed && toggleMenu(item.name)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
              "text-sidebar-foreground/85 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              collapsed && "justify-center px-2"
            )}
            aria-expanded={isExpanded}
          >
            <Icon className="h-5 w-5 shrink-0" />
            {!collapsed && (
              <>
                <span className="flex-1 text-left">{item.name}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform duration-300",
                    isExpanded && "rotate-180"
                  )}
                />
              </>
            )}
          </button>
          {!collapsed && (
            <div
              className={cn(
                "ml-6 grid overflow-hidden transition-all duration-300 ease-out",
                isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-70"
              )}
            >
              <div className="min-h-0 space-y-1">
              {item.children!.map((child) => (
                <NavItem key={child.href} item={child} isChild />
              ))}
              </div>
            </div>
          )}
        </div>
      )
    }

    return (
      <Link
        href={item.href || "#"}
        onClick={onMobileClose}
        className={cn(
          "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-[transform,background-color,color] duration-200",
          isActive 
            ? "bg-sidebar-primary text-sidebar-primary-foreground" 
            : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
          collapsed && !isChild && "justify-center px-2",
          isChild && "text-sm"
        )}
      >
        <Icon className={cn("shrink-0", isChild ? "h-4 w-4" : "h-5 w-5")} />
        {!collapsed && <span>{item.name}</span>}
      </Link>
    )
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={cn(
        "flex items-center h-16 px-4 border-b border-sidebar-border shrink-0",
        collapsed ? "justify-center" : "justify-between"
      )}>
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center shrink-0">
            <Users className="h-4 w-4 text-sidebar-primary-foreground" />
          </div>
          {!collapsed && (
            <span className="text-lg font-semibold text-sidebar-foreground">RRHH IA</span>
          )}
        </Link>
        <button
          onClick={onToggle}
          className={cn(
            "hidden lg:flex p-1.5 rounded-lg text-sidebar-muted hover:text-sidebar-foreground hover:bg-sidebar-accent transition-colors",
            collapsed && "absolute -right-3 top-6 bg-sidebar border border-sidebar-border"
          )}
        >
          <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
        </button>
      </div>

      {/* User Role Badge */}
      {!collapsed && user && (
        <div className="px-4 py-3 border-b border-sidebar-border">
          <div className="text-xs text-sidebar-muted">Conectado como</div>
          <div className="text-sm font-medium text-sidebar-foreground truncate">{user.name}</div>
          <div className={cn(
            "inline-flex items-center px-2 py-0.5 mt-1 rounded-full text-xs font-medium",
            user.role === "admin" && "bg-red-500/20 text-red-300",
            user.role === "rrhh" && "bg-blue-500/20 text-blue-300",
            user.role === "supervisor" && "bg-amber-500/20 text-amber-300",
            user.role === "empleado" && "bg-emerald-500/20 text-emerald-300",
          )}>
            {user.role === "admin" && "Administrador"}
            {user.role === "rrhh" && "Recursos Humanos"}
            {user.role === "supervisor" && "Supervisor"}
            {user.role === "empleado" && "Empleado"}
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {filteredNavigation.map((item) => (
          <NavItem key={item.name} item={item} />
        ))}
      </nav>

      {/* Bottom Navigation */}
      {filteredBottomNavigation.length > 0 && (
        <div className="p-3 border-t border-sidebar-border">
          {filteredBottomNavigation.map((item) => (
            <NavItem key={item.name} item={item} />
          ))}
        </div>
      )}
    </div>
  )

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Mobile Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-sidebar transform transition-transform duration-300 lg:hidden",
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <button
          onClick={onMobileClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-sidebar-muted hover:text-sidebar-foreground hover:bg-sidebar-accent"
        >
          <X className="h-5 w-5" />
        </button>
        <SidebarContent />
      </aside>

      {/* Desktop Sidebar */}
      <aside className={cn(
        "hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300",
        collapsed ? "lg:w-20" : "lg:w-64"
      )}>
        <SidebarContent />
      </aside>
    </>
  )
}
