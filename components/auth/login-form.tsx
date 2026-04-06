"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff, ArrowRight, Sparkles } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

interface LoginFormProps {
  onQuickSetup: () => void
}

export function LoginForm({ onQuickSetup }: LoginFormProps) {
  const router = useRouter()
  const { login } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    
    // Intentar login
    const success = await login(formData.email, formData.password)
    
    if (success) {
      router.push("/dashboard")
    } else {
      setError("No se encontro una cuenta con este correo. Usa la configuracion rapida para crear una.")
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Bienvenido de nuevo
        </h2>
        <p className="text-muted-foreground">
          Ingresa tus credenciales para acceder al sistema
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-sm text-destructive">
            {error}
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium text-foreground">
            Correo electronico
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="tu@empresa.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="h-11 bg-background border-input"
            required
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password" className="text-sm font-medium text-foreground">
              Contrasena
            </Label>
            <button 
              type="button"
              className="text-sm text-primary hover:text-primary/80 transition-colors"
            >
              Olvidaste tu contrasena?
            </button>
          </div>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="........"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="h-11 pr-10 bg-background border-input"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <Button 
          type="submit" 
          className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
          disabled={isLoading}
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              Iniciando sesion...
            </div>
          ) : (
            <span className="flex items-center gap-2">
              Iniciar sesion
              <ArrowRight className="h-4 w-4" />
            </span>
          )}
        </Button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            O continua con
          </span>
        </div>
      </div>

      <Button
        type="button"
        variant="outline"
        className="w-full h-11 border-border hover:bg-secondary/50 gap-2"
        onClick={onQuickSetup}
      >
        <Sparkles className="h-4 w-4 text-accent" />
        Configuracion rapida de usuario
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        No tienes una cuenta?{" "}
        <button 
          type="button"
          onClick={onQuickSetup}
          className="text-primary hover:text-primary/80 font-medium transition-colors"
        >
          Crea una ahora
        </button>
      </p>
    </div>
  )
}
