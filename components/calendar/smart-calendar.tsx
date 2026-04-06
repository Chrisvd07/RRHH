"use client"

import { useState, useMemo } from "react"
import { ChevronLeft, ChevronRight, Calendar, BarChart3, AlertCircle, Sparkles } from "lucide-react"
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, getDay } from "date-fns"
import { es } from "date-fns/locale"

interface DominicanHoliday {
  name: string
  type: string
  isPublicHoliday: boolean
  category: string
}

const DOMINICAN_HOLIDAYS: Record<string, DominicanHoliday> = {
  "2026-01-01": { name: "Año Nuevo", type: "national-holiday", isPublicHoliday: true, category: "Celebración" },
  "2026-01-06": { name: "Día de Reyes", type: "national-holiday", isPublicHoliday: true, category: "Religiosa" },
  "2026-01-26": { name: "Natalicio de Juan Pablo Duarte", type: "national-holiday", isPublicHoliday: true, category: "Nacional" },
  "2026-02-27": { name: "Independencia Nacional", type: "national-holiday", isPublicHoliday: true, category: "Nacional" },
  "2026-04-10": { name: "Viernes Santo", type: "national-holiday", isPublicHoliday: true, category: "Religiosa" },
  "2026-04-11": { name: "Sábado de Gloria", type: "national-holiday", isPublicHoliday: true, category: "Religiosa" },
  "2026-05-01": { name: "Día del Trabajador", type: "national-holiday", isPublicHoliday: true, category: "Laboral" },
  "2026-08-16": { name: "Restauración de la República", type: "national-holiday", isPublicHoliday: true, category: "Nacional" },
  "2026-11-06": { name: "Día de Constitución", type: "national-holiday", isPublicHoliday: true, category: "Nacional" },
  "2026-12-25": { name: "Navidad", type: "national-holiday", isPublicHoliday: true, category: "Religiosa" },
}

const DAY_COLORS = {
  "national-holiday": { bg: "#c41e3a", text: "white", label: "Feriado Nacional", light: "#fed7d7" },
  worked: { bg: "#38a169", text: "white", label: "Día Trabajado", light: "#c6f6d5" },
  vacation: { bg: "#3182ce", text: "white", label: "Licencia", light: "#bee3f8" },
  "sick-leave": { bg: "#ed8936", text: "white", label: "Incapacidad", light: "#feebc8" },
  payday: { bg: "#9f7aea", text: "white", label: "Día de Pago", light: "#e9d8fd" },
  celebration: { bg: "#d69e2e", text: "white", label: "Celebración", light: "#fbd38d" },
  observance: { bg: "#c05621", text: "white", label: "Observancia", light: "#fed7d7" },
}

export function SmartCalendarPro() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 3, 1)) // Abril 2026
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const monthName = format(currentDate, "MMMM", { locale: es })
  const yearName = format(currentDate, "yyyy")

  const handlePreviousMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1))
    setSelectedDate(null)
  }

  const handleNextMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1))
    setSelectedDate(null)
  }

  const monthHolidays = useMemo(() => {
    return daysInMonth
      .map(day => {
        const dateStr = format(day, "yyyy-MM-dd")
        if (dateStr in DOMINICAN_HOLIDAYS) {
          return { date: dateStr, ...DOMINICAN_HOLIDAYS[dateStr] }
        }
        return null
      })
      .filter((h): h is NonNullable<typeof h> => h !== null)
  }, [daysInMonth])

  const stats = useMemo(() => {
    return {
      totalHolidays: monthHolidays.length,
      workingDays: daysInMonth.length - monthHolidays.length,
    }
  }, [monthHolidays, daysInMonth])

  const weekDays = ["LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB", "DOM"]
  const firstDayOfWeek = getDay(monthStart) === 0 ? 6 : getDay(monthStart) - 1

  const calendarGrid: (Date | null)[] = []
  for (let i = 0; i < firstDayOfWeek; i++) {
    calendarGrid.push(null)
  }
  calendarGrid.push(...daysInMonth)
  while (calendarGrid.length % 7 !== 0) {
    calendarGrid.push(null)
  }

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)" }}>
      {/* Header Premium */}
      <div className="border-b border-gray-200 shadow-sm" style={{ background: "white" }}>
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #c41e3a 0%, #003d82 100%)" }}>
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Calendario Laboral RD</h1>
                <p className="text-sm text-gray-500 mt-1">República Dominicana 2026</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-gray-900 capitalize">{monthName}</p>
              <p className="text-gray-600 font-medium">{yearName}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <button
                onClick={handlePreviousMonth}
                className="p-2 rounded-lg transition-all hover:bg-gray-100 active:scale-95"
              >
                <ChevronLeft className="w-5 h-5 text-gray-700" />
              </button>
              <button
                onClick={handleNextMonth}
                className="p-2 rounded-lg transition-all hover:bg-gray-100 active:scale-95"
              >
                <ChevronRight className="w-5 h-5 text-gray-700" />
              </button>
            </div>

            {/* Quick Stats */}
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" style={{ color: "#c41e3a" }} />
                <span className="text-sm text-gray-600">
                  <span className="font-bold text-gray-900">{stats.totalHolidays}</span> feriados
                </span>
              </div>
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" style={{ color: "#38a169" }} />
                <span className="text-sm text-gray-600">
                  <span className="font-bold text-gray-900">{stats.workingDays}</span> días laborales
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-3 gap-8">
          {/* Calendar */}
          <div className="col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8" style={{ border: "1px solid #e2e8f0" }}>
              {/* Days Header */}
              <div className="grid grid-cols-7 gap-3 mb-6">
                {weekDays.map(day => (
                  <div key={day} className="text-center">
                    <p className="text-xs font-bold text-gray-600 uppercase tracking-wider py-2">{day}</p>
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-3">
                {calendarGrid.map((day, idx) => {
                  if (!day) {
                    return <div key={`empty-${idx}`} className="aspect-square" />
                  }

                  const dateStr = format(day, "yyyy-MM-dd")
                  const isHoliday = dateStr in DOMINICAN_HOLIDAYS
                  const holiday = isHoliday ? DOMINICAN_HOLIDAYS[dateStr] : null
                  const isDayToday = isToday(day)
                  const isSelected = selectedDate === dateStr
                  const notInMonth = !isSameMonth(day, currentDate)

                  const bgColor = isHoliday ? DAY_COLORS["national-holiday"].light : "bg-gray-50"
                  const textColor = notInMonth ? "text-gray-300" : "text-gray-900"
                  const borderColor = isDayToday ? "#c41e3a" : "#e2e8f0"

                  return (
                    <button
                      key={dateStr}
                      onClick={() => {
                        setSelectedDate(isSelected ? null : dateStr)
                      }}
                      className="aspect-square rounded-xl p-2 flex flex-col items-center justify-center transition-all duration-200 relative group"
                      style={{
                        backgroundColor: isSelected ? DAY_COLORS["national-holiday"].light : bgColor,
                        borderColor: isSelected ? DAY_COLORS["national-holiday"].bg : borderColor,
                        borderWidth: isSelected ? "2px" : "1px",
                        borderStyle: "solid",
                        cursor: notInMonth ? "default" : "pointer",
                      }}
                      disabled={notInMonth}
                    >
                      <span className={`text-sm font-bold ${textColor}`}>
                        {format(day, "d")}
                      </span>

                      {isHoliday && (
                        <div className="mt-1 w-2 h-2 rounded-full" style={{ background: DAY_COLORS["national-holiday"].bg }} />
                      )}

                      {/* Tooltip */}
                      {holiday && (
                        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs px-3 py-1 rounded-lg whitespace-nowrap pointer-events-none z-50">
                          {holiday.name}
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Holiday Info Card */}
            {selectedDate && DOMINICAN_HOLIDAYS[selectedDate] && (
              <div className="bg-gradient-to-br rounded-2xl shadow-lg p-6 text-white" style={{ background: "linear-gradient(135deg, #c41e3a 0%, #a01830 100%)" }}>
                <div className="flex items-start gap-3 mb-4">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg">
                      {DOMINICAN_HOLIDAYS[selectedDate].name}
                    </h3>
                    <p className="text-sm opacity-90 mt-1">
                      {format(new Date(selectedDate + "T00:00:00"), "EEEE, d 'de' MMMM 'de' yyyy", { locale: es })}
                    </p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="opacity-90">Tipo:</span>
                    <span className="font-semibold">{DOMINICAN_HOLIDAYS[selectedDate].category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-90">Estado:</span>
                    <span className="font-semibold">No Laboral</span>
                  </div>
                </div>
              </div>
            )}

            {/* Holidays List */}
            <div className="bg-white rounded-2xl shadow-lg p-6" style={{ border: "1px solid #e2e8f0" }}>
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5" style={{ color: "#c41e3a" }} />
                Feriados de {monthName.charAt(0).toUpperCase() + monthName.slice(1)}
              </h3>

              <div className="space-y-3">
                {monthHolidays.length > 0 ? (
                  monthHolidays.map(holiday => (
                    <button
                      key={holiday.date}
                      onClick={() => setSelectedDate(holiday.date)}
                      className="w-full p-3 rounded-xl transition-all text-left hover:scale-105"
                      style={{
                        background: DAY_COLORS["national-holiday"].light,
                        borderLeft: `4px solid ${DAY_COLORS["national-holiday"].bg}`,
                      }}
                    >
                      <p className="text-sm font-bold text-gray-900">{holiday.name}</p>
                      <p className="text-xs text-gray-600 mt-1">
                        {format(new Date(holiday.date + "T00:00:00"), "d MMM", { locale: es })}
                      </p>
                    </button>
                  ))
                ) : (
                  <p className="text-sm text-gray-500 text-center py-4">Sin feriados este mes</p>
                )}
              </div>
            </div>

            {/* Statistics Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6" style={{ border: "1px solid #e2e8f0" }}>
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5" style={{ color: "#38a169" }} />
                Estadísticas
              </h3>

              <div className="space-y-4">
                <div>
                  <p className="text-xs text-gray-600 uppercase font-bold mb-2">Días del mes</p>
                  <p className="text-2xl font-bold text-gray-900">{daysInMonth.length}</p>
                </div>

                <div className="h-px bg-gray-100" />

                <div>
                  <p className="text-xs text-gray-600 uppercase font-bold mb-2">Feriados</p>
                  <p className="text-2xl font-bold" style={{ color: "#c41e3a" }}>{stats.totalHolidays}</p>
                </div>

                <div className="h-px bg-gray-100" />

                <div>
                  <p className="text-xs text-gray-600 uppercase font-bold mb-2">Días laborales</p>
                  <p className="text-2xl font-bold" style={{ color: "#38a169" }}>{stats.workingDays}</p>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="bg-white rounded-2xl shadow-lg p-6" style={{ border: "1px solid #e2e8f0" }}>
              <h3 className="font-bold text-gray-900 mb-4">Leyenda</h3>

              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ background: DAY_COLORS["national-holiday"].bg }} />
                  <span className="text-sm text-gray-700">Feriado Nacional</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 bg-white mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <p className="text-center text-sm text-gray-600">
            Calendario Laboral de la República Dominicana © 2026 | Gestión profesional de horarios
          </p>
        </div>
      </div>
    </div>
  )
}