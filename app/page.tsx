"use client"

import { useState } from "react"
import { LoginForm } from "@/components/auth/login-form"
import { QuickUserSetup } from "@/components/auth/quick-user-setup"

export default function LoginPage() {
  const [showQuickSetup, setShowQuickSetup] = useState(false)

  return (
    <main className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-sidebar relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sidebar via-sidebar to-sidebar-accent opacity-90" />
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-sidebar-primary flex items-center justify-center">
                <svg 
                  className="w-6 h-6 text-sidebar-primary-foreground" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" 
                  />
                </svg>
              </div>
              <span className="text-xl font-semibold text-sidebar-foreground">RRHH IA</span>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-bold text-sidebar-foreground leading-tight text-balance">
                Gestiona tu equipo de forma inteligente
              </h1>
              <p className="mt-4 text-lg text-sidebar-muted leading-relaxed">
                Sistema completo de recursos humanos con procesamiento de nomina, 
                prestamos, solicitudes y reportes automatizados.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-sidebar-accent/50 border border-sidebar-border">
                <div className="text-2xl font-bold text-sidebar-primary">+500</div>
                <div className="text-sm text-sidebar-muted">Empresas activas</div>
              </div>
              <div className="p-4 rounded-lg bg-sidebar-accent/50 border border-sidebar-border">
                <div className="text-2xl font-bold text-sidebar-primary">98%</div>
                <div className="text-sm text-sidebar-muted">Satisfaccion</div>
              </div>
            </div>
          </div>

          <div className="text-sm text-sidebar-muted">
            &copy; 2026 RRHH IA. Todos los derechos reservados.
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-sidebar-primary/10 blur-3xl" />
        <div className="absolute -left-20 -bottom-20 w-96 h-96 rounded-full bg-sidebar-primary/5 blur-3xl" />
      </div>

      {/* Right Panel - Auth Forms */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-background">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8 flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <svg 
                className="w-6 h-6 text-primary-foreground" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" 
                />
              </svg>
            </div>
            <span className="text-xl font-semibold text-foreground">RRHH IA</span>
          </div>

          {showQuickSetup ? (
            <QuickUserSetup onBack={() => setShowQuickSetup(false)} />
          ) : (
            <LoginForm onQuickSetup={() => setShowQuickSetup(true)} />
          )}
        </div>
      </div>
    </main>
  )
}
