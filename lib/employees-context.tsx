"use client"

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"

export type EmployeeStatus = "active" | "inactive"

export interface Employee {
  id: string
  name: string
  email: string
  phone: string
  department: string
  position: string
  salary: number
  status: EmployeeStatus
  startDate: string
  avatar: string
}

interface EmployeeCreateInput {
  name: string
  email: string
  phone: string
  department: string
  position: string
  salary: number
}

interface EmployeesContextType {
  employees: Employee[]
  createEmployee: (payload: EmployeeCreateInput) => Employee
  deleteEmployee: (employeeId: string) => void
  getEmployeeByName: (name: string) => Employee | undefined
}

const STORAGE_KEY = "rrhh_employees_v1"

const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: "emp-1",
    name: "Maria Garcia",
    email: "maria.garcia@empresa.com",
    phone: "809-555-0101",
    department: "Recursos Humanos",
    position: "Gerente de RRHH",
    salary: 85000,
    status: "active",
    startDate: "2022-03-15",
    avatar: "MG",
  },
  {
    id: "emp-2",
    name: "Juan Martinez",
    email: "juan.martinez@empresa.com",
    phone: "809-555-0102",
    department: "Tecnologia",
    position: "Desarrollador Senior",
    salary: 75000,
    status: "active",
    startDate: "2021-08-01",
    avatar: "JM",
  },
  {
    id: "emp-3",
    name: "Ana Rodriguez",
    email: "ana.rodriguez@empresa.com",
    phone: "809-555-0103",
    department: "Finanzas",
    position: "Contadora",
    salary: 55000,
    status: "active",
    startDate: "2023-01-10",
    avatar: "AR",
  },
  {
    id: "emp-4",
    name: "Carlos Perez",
    email: "carlos.perez@empresa.com",
    phone: "809-555-0104",
    department: "Ventas",
    position: "Ejecutivo de Ventas",
    salary: 45000,
    status: "inactive",
    startDate: "2020-06-20",
    avatar: "CP",
  },
  {
    id: "emp-5",
    name: "Laura Sanchez",
    email: "laura.sanchez@empresa.com",
    phone: "809-555-0105",
    department: "Marketing",
    position: "Disenadora Grafica",
    salary: 50000,
    status: "active",
    startDate: "2023-09-01",
    avatar: "LS",
  },
]

const EmployeesContext = createContext<EmployeesContextType | undefined>(undefined)

function getInitials(name: string): string {
  const [first = "", second = ""] = name.trim().split(/\s+/)
  return `${first[0] ?? ""}${second[0] ?? ""}`.toUpperCase()
}

export function EmployeesProvider({ children }: { children: ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setEmployees(JSON.parse(stored))
      } else {
        setEmployees(INITIAL_EMPLOYEES)
      }
    } catch {
      setEmployees(INITIAL_EMPLOYEES)
    } finally {
      setLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (!loaded) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees))
  }, [employees, loaded])

  const value = useMemo<EmployeesContextType>(() => ({
    employees,
    createEmployee: (payload) => {
      const employee: Employee = {
        id: `emp-${crypto.randomUUID()}`,
        name: payload.name.trim(),
        email: payload.email.trim(),
        phone: payload.phone.trim(),
        department: payload.department.trim(),
        position: payload.position.trim(),
        salary: payload.salary,
        status: "active",
        startDate: new Date().toISOString().slice(0, 10),
        avatar: getInitials(payload.name),
      }
      setEmployees((prev) => [employee, ...prev])
      return employee
    },
    deleteEmployee: (employeeId) => {
      setEmployees((prev) => prev.filter((employee) => employee.id !== employeeId))
    },
    getEmployeeByName: (name) => {
      const normalized = name.trim().toLowerCase()
      return employees.find((employee) => employee.name.toLowerCase() === normalized)
    },
  }), [employees])

  return <EmployeesContext.Provider value={value}>{loaded ? children : null}</EmployeesContext.Provider>
}

export function useEmployees() {
  const context = useContext(EmployeesContext)
  if (!context) {
    throw new Error("useEmployees must be used within EmployeesProvider")
  }
  return context
}
