"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

export type UserRole = "admin" | "rrhh" | "supervisor" | "empleado"

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
  department?: string
  position?: string
}

export interface Permission {
  module: string
  canView: boolean
  canCreate: boolean
  canEdit: boolean
  canDelete: boolean
  canApprove: boolean
}

// Definición de permisos por rol
export const rolePermissions: Record<UserRole, Record<string, Permission>> = {
  admin: {
    dashboard: { module: "dashboard", canView: true, canCreate: true, canEdit: true, canDelete: true, canApprove: true },
    colaboradores: { module: "colaboradores", canView: true, canCreate: true, canEdit: true, canDelete: true, canApprove: true },
    turnos: { module: "turnos", canView: true, canCreate: true, canEdit: true, canDelete: true, canApprove: true },
    organigrama: { module: "organigrama", canView: true, canCreate: true, canEdit: true, canDelete: true, canApprove: true },
    contratacion: { module: "contratacion", canView: true, canCreate: true, canEdit: true, canDelete: true, canApprove: true },
    desempeno: { module: "desempeno", canView: true, canCreate: true, canEdit: true, canDelete: true, canApprove: true },
    periodos: { module: "periodos", canView: true, canCreate: true, canEdit: true, canDelete: true, canApprove: true },
    procesar: { module: "procesar", canView: true, canCreate: true, canEdit: true, canDelete: true, canApprove: true },
    historial: { module: "historial", canView: true, canCreate: true, canEdit: true, canDelete: true, canApprove: true },
    prestamos: { module: "prestamos", canView: true, canCreate: true, canEdit: true, canDelete: true, canApprove: true },
    solicitudes: { module: "solicitudes", canView: true, canCreate: true, canEdit: true, canDelete: true, canApprove: true },
    declaraciones: { module: "declaraciones", canView: true, canCreate: true, canEdit: true, canDelete: true, canApprove: true },
    reportes: { module: "reportes", canView: true, canCreate: true, canEdit: true, canDelete: true, canApprove: true },
    configuracion: { module: "configuracion", canView: true, canCreate: true, canEdit: true, canDelete: true, canApprove: true },
    tasas: { module: "tasas", canView: true, canCreate: true, canEdit: true, canDelete: true, canApprove: true },
    roles: { module: "roles", canView: true, canCreate: true, canEdit: true, canDelete: true, canApprove: true },
    perfil: { module: "perfil", canView: true, canCreate: true, canEdit: true, canDelete: true, canApprove: true },
  },
  rrhh: {
    dashboard: { module: "dashboard", canView: true, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    colaboradores: { module: "colaboradores", canView: true, canCreate: true, canEdit: true, canDelete: false, canApprove: false },
    turnos: { module: "turnos", canView: true, canCreate: true, canEdit: true, canDelete: false, canApprove: false },
    organigrama: { module: "organigrama", canView: true, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    contratacion: { module: "contratacion", canView: true, canCreate: true, canEdit: true, canDelete: false, canApprove: true },
    desempeno: { module: "desempeno", canView: true, canCreate: true, canEdit: true, canDelete: false, canApprove: false },
    periodos: { module: "periodos", canView: true, canCreate: true, canEdit: true, canDelete: false, canApprove: false },
    procesar: { module: "procesar", canView: true, canCreate: true, canEdit: false, canDelete: false, canApprove: false },
    historial: { module: "historial", canView: true, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    prestamos: { module: "prestamos", canView: true, canCreate: true, canEdit: true, canDelete: false, canApprove: false },
    solicitudes: { module: "solicitudes", canView: true, canCreate: true, canEdit: true, canDelete: false, canApprove: true },
    declaraciones: { module: "declaraciones", canView: true, canCreate: true, canEdit: false, canDelete: false, canApprove: false },
    reportes: { module: "reportes", canView: true, canCreate: true, canEdit: false, canDelete: false, canApprove: false },
    configuracion: { module: "configuracion", canView: false, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    tasas: { module: "tasas", canView: true, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    roles: { module: "roles", canView: false, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    perfil: { module: "perfil", canView: true, canCreate: false, canEdit: true, canDelete: false, canApprove: false },
  },
  supervisor: {
    dashboard: { module: "dashboard", canView: true, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    colaboradores: { module: "colaboradores", canView: true, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    turnos: { module: "turnos", canView: true, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    organigrama: { module: "organigrama", canView: true, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    contratacion: { module: "contratacion", canView: false, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    desempeno: { module: "desempeno", canView: true, canCreate: true, canEdit: true, canDelete: false, canApprove: true },
    periodos: { module: "periodos", canView: false, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    procesar: { module: "procesar", canView: false, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    historial: { module: "historial", canView: true, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    prestamos: { module: "prestamos", canView: true, canCreate: false, canEdit: false, canDelete: false, canApprove: true },
    solicitudes: { module: "solicitudes", canView: true, canCreate: false, canEdit: false, canDelete: false, canApprove: true },
    declaraciones: { module: "declaraciones", canView: false, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    reportes: { module: "reportes", canView: true, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    configuracion: { module: "configuracion", canView: false, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    tasas: { module: "tasas", canView: false, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    roles: { module: "roles", canView: false, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    perfil: { module: "perfil", canView: true, canCreate: false, canEdit: true, canDelete: false, canApprove: false },
  },
  empleado: {
    dashboard: { module: "dashboard", canView: true, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    colaboradores: { module: "colaboradores", canView: false, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    turnos: { module: "turnos", canView: true, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    organigrama: { module: "organigrama", canView: false, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    contratacion: { module: "contratacion", canView: false, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    desempeno: { module: "desempeno", canView: true, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    periodos: { module: "periodos", canView: false, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    procesar: { module: "procesar", canView: false, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    historial: { module: "historial", canView: true, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    prestamos: { module: "prestamos", canView: true, canCreate: true, canEdit: false, canDelete: false, canApprove: false },
    solicitudes: { module: "solicitudes", canView: true, canCreate: true, canEdit: false, canDelete: false, canApprove: false },
    declaraciones: { module: "declaraciones", canView: false, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    reportes: { module: "reportes", canView: false, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    configuracion: { module: "configuracion", canView: false, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    tasas: { module: "tasas", canView: false, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    roles: { module: "roles", canView: false, canCreate: false, canEdit: false, canDelete: false, canApprove: false },
    perfil: { module: "perfil", canView: true, canCreate: false, canEdit: true, canDelete: false, canApprove: false },
  },
}

// Descripción de roles para mostrar en la UI
export const roleDescriptions: Record<UserRole, { name: string; description: string; color: string }> = {
  admin: {
    name: "Administrador",
    description: "Acceso total al sistema. Puede crear, editar, eliminar y aprobar en todos los módulos.",
    color: "bg-red-100 text-red-800",
  },
  rrhh: {
    name: "Recursos Humanos",
    description: "Gestión de personal, nómina, préstamos y solicitudes. No puede acceder a configuración del sistema.",
    color: "bg-blue-100 text-blue-800",
  },
  supervisor: {
    name: "Supervisor",
    description: "Puede ver información de su equipo, aprobar solicitudes y evaluar desempeño.",
    color: "bg-amber-100 text-amber-800",
  },
  empleado: {
    name: "Empleado",
    description: "Acceso limitado a su información personal, solicitudes y préstamos propios.",
    color: "bg-emerald-100 text-emerald-800",
  },
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  createQuickUser: (name: string, email: string, role: UserRole) => void
  hasPermission: (module: string, action: "canView" | "canCreate" | "canEdit" | "canDelete" | "canApprove") => boolean
  getModulePermission: (module: string) => Permission | null
  updateUserAvatar: (avatar: string) => void
  updateUserProfile: (updates: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Recuperar usuario de localStorage al cargar
    const savedUser = localStorage.getItem("rrhh_user")
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser)
      setUser(parsedUser)
      setIsAuthenticated(true)
    }
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simular autenticación - en producción esto sería una llamada a la API
    const savedUsers = localStorage.getItem("rrhh_users")
    const users: User[] = savedUsers ? JSON.parse(savedUsers) : []
    
    const foundUser = users.find(u => u.email === email)
    if (foundUser) {
      setUser(foundUser)
      setIsAuthenticated(true)
      localStorage.setItem("rrhh_user", JSON.stringify(foundUser))
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem("rrhh_user")
  }

  const createQuickUser = (name: string, email: string, role: UserRole) => {
    const newUser: User = {
      id: crypto.randomUUID(),
      name,
      email,
      role,
      department: role === "admin" ? "Dirección" : role === "rrhh" ? "Recursos Humanos" : role === "supervisor" ? "Operaciones" : "General",
      position: roleDescriptions[role].name,
    }

    // Guardar en lista de usuarios
    const savedUsers = localStorage.getItem("rrhh_users")
    const users: User[] = savedUsers ? JSON.parse(savedUsers) : []
    users.push(newUser)
    localStorage.setItem("rrhh_users", JSON.stringify(users))

    // Iniciar sesión automáticamente
    setUser(newUser)
    setIsAuthenticated(true)
    localStorage.setItem("rrhh_user", JSON.stringify(newUser))
  }

  const hasPermission = (module: string, action: "canView" | "canCreate" | "canEdit" | "canDelete" | "canApprove"): boolean => {
    if (!user) return false
    const permissions = rolePermissions[user.role]
    const modulePermission = permissions[module]
    if (!modulePermission) return false
    return modulePermission[action]
  }

  const getModulePermission = (module: string): Permission | null => {
    if (!user) return null
    return rolePermissions[user.role][module] || null
  }

  const updateUserAvatar = (avatar: string) => {
    if (!user) return
    const updatedUser = { ...user, avatar }
    setUser(updatedUser)
    localStorage.setItem("rrhh_user", JSON.stringify(updatedUser))

    // Actualizar en la lista de usuarios
    const savedUsers = localStorage.getItem("rrhh_users")
    const users: User[] = savedUsers ? JSON.parse(savedUsers) : []
    const userIndex = users.findIndex(u => u.id === user.id)
    if (userIndex !== -1) {
      users[userIndex] = updatedUser
      localStorage.setItem("rrhh_users", JSON.stringify(users))
    }
  }

  const updateUserProfile = (updates: Partial<User>) => {
    if (!user) return
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    localStorage.setItem("rrhh_user", JSON.stringify(updatedUser))

    // Actualizar en la lista de usuarios
    const savedUsers = localStorage.getItem("rrhh_users")
    const users: User[] = savedUsers ? JSON.parse(savedUsers) : []
    const userIndex = users.findIndex(u => u.id === user.id)
    if (userIndex !== -1) {
      users[userIndex] = updatedUser
      localStorage.setItem("rrhh_users", JSON.stringify(users))
    }
  }

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      login,
      logout,
      createQuickUser,
      hasPermission,
      getModulePermission,
      updateUserAvatar,
      updateUserProfile,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
