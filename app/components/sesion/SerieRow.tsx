'use client'

interface SerieRowProps {
  numSerie: number
  serieId: string
  // Lo que hizo en esta misma serie la vez anterior: se muestra debajo y
  // como placeholder de los inputs
  anterior: { peso_kg: number | null; repeticiones: number | null } | null
  rangoObjetivo: string        // reps objetivo de esta serie según la rutina (ej: "6-8")
  pesoActual: string
  repsActual: string
  completada: boolean
  onPesoChange: (serieId: string, value: string) => void
  onRepsChange: (serieId: string, value: string) => void
  onPesoBlur: (serieId: string) => void  // auto-completa series vacías del mismo ejercicio
  onBlur: (serieId: string) => void      // solo guarda (reps y otros campos)
  onToggleCompletada: (serieId: string) => void
}

import { formatearUltimaVez } from '@/lib/utils/sesion-activa'

export default function SerieRow({
  numSerie,
  serieId,
  anterior,
  rangoObjetivo,
  pesoActual,
  repsActual,
  completada,
  onPesoChange,
  onRepsChange,
  onPesoBlur,
  onBlur,
  onToggleCompletada,
}: SerieRowProps) {
  const pesoPrevio = anterior?.peso_kg ?? null
  const repsPrevias = anterior?.repeticiones ?? null
  const textoAnterior = anterior ? formatearUltimaVez([anterior]) : null

  return (
    <div
      className={`py-2 px-3 rounded-xl transition-colors ${
        completada ? 'bg-yellow-50' : 'bg-slate-50'
      }`}
    >
      <div className="flex items-center gap-2">
        {/* Número de serie */}
        <span className="text-sm font-semibold text-slate-400 w-5 text-center flex-shrink-0">
          {numSerie}
        </span>

        {/* Input peso */}
        <input
          type="number"
          inputMode="decimal"
          min="0"
          value={pesoActual}
          onChange={(e) => onPesoChange(serieId, e.target.value)}
          onBlur={() => onPesoBlur(serieId)}
          placeholder={pesoPrevio !== null ? String(pesoPrevio) : '—'}
          className="w-20 min-h-11 px-2 py-2 text-center text-base font-medium border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 outline-none"
        />

        {/* Input reps */}
        <input
          type="number"
          inputMode="numeric"
          min="0"
          value={repsActual}
          onChange={(e) => onRepsChange(serieId, e.target.value)}
          onBlur={() => onBlur(serieId)}
          placeholder={repsPrevias !== null ? String(repsPrevias) : '—'}
          className="w-16 min-h-11 px-2 py-2 text-center text-base font-medium border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 outline-none"
        />

        {/* Reps objetivo de esta serie */}
        <span
          className="w-11 text-center text-sm font-medium text-slate-500 truncate flex-shrink-0"
          title={rangoObjetivo || undefined}
        >
          {rangoObjetivo || '—'}
        </span>

        {/* Toggle completada */}
        <button
          type="button"
          onClick={() => onToggleCompletada(serieId)}
          className={`ml-auto w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
            completada
              ? 'bg-yellow-500 text-black'
              : 'bg-white border-2 border-slate-200 text-slate-200'
          }`}
          aria-label={completada ? 'Marcar como incompleta' : 'Marcar como completada'}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </button>
      </div>
      {/* La vez anterior, a la vista: el placeholder solo no alcanza (se lee como vacío) */}
      {textoAnterior && (
        <p className="pl-7 mt-1 text-sm text-slate-600 tabular-nums">
          Antes: <span className="font-semibold text-slate-800">{textoAnterior}</span>
        </p>
      )}
    </div>
  )
}
