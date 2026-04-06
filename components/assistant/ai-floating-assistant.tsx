"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { Bot, MessageCircle, Send, Sparkles, Trash2, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { useAuth } from "@/lib/auth-context"
import { useEmployees } from "@/lib/employees-context"
import { usePresence } from "@/lib/presence-context"
import { ASSISTANT_LOCATIONS } from "@/lib/role-navigation"

interface ChatMessage {
  id: string
  from: "user" | "assistant"
  text: string
}

const SUGGESTIONS = [
  "Ayuda: que puedo hacer con mi rol",
  "Donde queda reportes",
  "Consulta: cuantos empleados activos hay",
  "Crear empleado: Pedro Diaz, pedro@empresa.com, 809-555-0000, Tecnologia, QA, 42000",
  "Eliminar empleado: Carlos Perez",
  "Reporte de presencia",
  "Cuando pagan la nomina",
]

export function AIFloatingAssistant() {
  const router = useRouter()
  const { user, hasPermission } = useAuth()
  const { employees, createEmployee, deleteEmployee, getEmployeeByName } = useEmployees()
  const { score, hasAlert } = usePresence()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      from: "assistant",
      text: "Hola, soy tu asistente IA. Puedo crear/eliminar empleados, responder dudas de autoservicio y generar reportes rapidos.",
    },
  ])
  const [pendingDeleteName, setPendingDeleteName] = useState<string | null>(null)

  const employeeStats = useMemo(() => {
    const active = employees.filter((employee) => employee.status === "active").length
    return { total: employees.length, active }
  }, [employees])

  const availableLocations = useMemo(
    () => ASSISTANT_LOCATIONS.filter((item) => hasPermission(item.permission, "canView")),
    [hasPermission]
  )

  function appendMessage(from: ChatMessage["from"], text: string) {
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), from, text }])
  }

  function handleCreateCommand(text: string) {
    if (!hasPermission("colaboradores", "canCreate")) {
      return "Tu rol no tiene permiso para crear empleados."
    }

    const payload = text.split(":")[1]?.split(",").map((item) => item.trim()) ?? []
    if (payload.length < 6) {
      return "Formato esperado: Crear empleado: Nombre, email, telefono, departamento, posicion, salario"
    }

    const [name, email, phone, department, position, salaryRaw] = payload
    const salary = Number(salaryRaw)
    if (!Number.isFinite(salary) || salary <= 0) {
      return "El salario debe ser un numero valido."
    }

    const employee = createEmployee({ name, email, phone, department, position, salary })
    return `Empleado creado: ${employee.name} (${employee.department}).`
  }

  function handleDeleteCommand(text: string) {
    if (!hasPermission("colaboradores", "canDelete")) {
      return "Tu rol no tiene permiso para eliminar empleados."
    }

    const name = text.split(":")[1]?.trim()
    if (!name) {
      return "Formato esperado: Eliminar empleado: Nombre Apellido"
    }

    const target = getEmployeeByName(name)
    if (!target) {
      return `No encontre a ${name} en el registro.`
    }

    setPendingDeleteName(target.name)
    return `Accion sensible detectada. Confirma la eliminacion de ${target.name}.`
  }

  function handleAutoservicio(text: string) {
    const normalized = text.toLowerCase()
    if (normalized.includes("vacaciones")) {
      return "Tienes 8 dias de vacaciones disponibles y 2 pendientes de aprobacion."
    }
    if (normalized.includes("nomina") || normalized.includes("pago")) {
      return "La proxima nomina se procesa el 15 de este mes."
    }
    if (normalized.includes("dias he trabajado")) {
      return "Este mes llevas 17 dias trabajados, 1 permiso y 0 faltas."
    }
    return null
  }

  function handleNavigationHelp(text: string) {
    const normalized = text.toLowerCase()
    if (!normalized.includes("donde") && !normalized.includes("queda") && !normalized.includes("ir a")) {
      return null
    }

    const match = availableLocations.find((item) => normalized.includes(item.key) || normalized.includes(item.label.toLowerCase()))
    if (match) {
      router.push(match.path)
      return `Te llevo a ${match.label}. Ruta: ${match.path}`
    }

    if (availableLocations.length === 0) {
      return "Tu rol no tiene modulos habilitados en este momento."
    }

    const options = availableLocations.map((item) => item.label).join(", ")
    return `No encontre ese modulo para tu rol. Puedes usar: ${options}.`
  }

  function handleGeneralHelp(text: string) {
    const normalized = text.toLowerCase()
    if (!normalized.includes("ayuda") && !normalized.includes("que puedo") && !normalized.includes("qué puedo")) {
      return null
    }

    const canUse = availableLocations.map((item) => item.label).join(", ")
    return `Como ${user?.role ?? "usuario"}, tienes acceso a: ${canUse || "ningun modulo"}. Puedes pedirme: "donde queda reportes" o "ir a colaboradores".`
  }

  function handleReport() {
    return `Reporte rapido: ${employeeStats.active}/${employeeStats.total} empleados activos. Score de presencia global: ${score}. Estado: ${hasAlert ? "Alerta" : "Estable"}.`
  }

  function runAssistant(text: string) {
    const normalized = text.toLowerCase()
    const help = handleGeneralHelp(text)
    if (help) return help
    const navigation = handleNavigationHelp(text)
    if (navigation) return navigation
    if (normalized.startsWith("crear empleado")) return handleCreateCommand(text)
    if (normalized.startsWith("eliminar empleado")) return handleDeleteCommand(text)
    if (normalized.includes("reporte de presencia")) return handleReport()
    if (normalized.includes("cuantos empleados")) return `Hay ${employeeStats.total} empleados registrados (${employeeStats.active} activos).`
    const autoservicio = handleAutoservicio(text)
    if (autoservicio) return autoservicio
    return "Puedo ayudarte con CRUD de empleados, reportes de presencia, vacaciones y nomina."
  }

  function onSend(messageText?: string) {
    const text = (messageText ?? input).trim()
    if (!text) return
    appendMessage("user", text)
    const reply = runAssistant(text)
    appendMessage("assistant", reply)
    setInput("")
  }

  function confirmDelete() {
    if (!pendingDeleteName) return
    const target = getEmployeeByName(pendingDeleteName)
    if (!target) {
      appendMessage("assistant", "El empleado ya no existe en la lista.")
      setPendingDeleteName(null)
      return
    }
    deleteEmployee(target.id)
    appendMessage("assistant", `Empleado eliminado: ${target.name}.`)
    setPendingDeleteName(null)
  }

  return (
    <>
      <div className="fixed bottom-5 right-5 z-50">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button className="h-14 w-14 rounded-full shadow-lg">
              <MessageCircle className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:max-w-xl">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Asistente IA RRHH
              </SheetTitle>
              <SheetDescription>
                Conectado como {user?.name ?? "usuario"} - Rol: {user?.role ?? "N/A"}
              </SheetDescription>
            </SheetHeader>

            <div className="flex-1 overflow-y-auto px-4 space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`rounded-lg p-3 text-sm ${message.from === "assistant" ? "bg-secondary/50" : "bg-primary text-primary-foreground ml-6"}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {message.from === "assistant" ? <Bot className="h-4 w-4" /> : <Send className="h-4 w-4" />}
                    <span className="font-medium">{message.from === "assistant" ? "IA" : "Tu"}</span>
                  </div>
                  {message.text}
                </div>
              ))}
            </div>

            <div className="px-4 py-2 space-y-2 border-t">
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.slice(0, 3).map((suggestion) => (
                  <Button key={suggestion} size="sm" variant="outline" onClick={() => onSend(suggestion)} className="text-xs">
                    {suggestion.length > 35 ? `${suggestion.slice(0, 35)}...` : suggestion}
                  </Button>
                ))}
              </div>
              <div className="flex gap-2">
                <Input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Escribe una accion o consulta..." />
                <Button onClick={() => onSend()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <div className="text-xs text-muted-foreground flex items-center gap-3">
                <span className="flex items-center gap-1"><UserPlus className="h-3 w-3" /> CRUD por rol</span>
                <span className="flex items-center gap-1"><Trash2 className="h-3 w-3" /> Confirmacion obligatoria</span>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <AlertDialog open={!!pendingDeleteName} onOpenChange={(value) => !value && setPendingDeleteName(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmacion obligatoria</AlertDialogTitle>
            <AlertDialogDescription>
              Seguro que quieres eliminar este empleado: <strong>{pendingDeleteName}</strong>?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>Si, eliminar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
