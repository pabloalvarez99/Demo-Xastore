'use client'

import { useState } from 'react'

interface Estrategia {
  id: number
  nombre: string
  descripcion: string
  estado: 'activa' | 'pausada' | 'completada'
  progreso: number
}

export default function ZeroTraceEstrategiasMockup() {
  const [estrategias] = useState<Estrategia[]>([
    {
      id: 1,
      nombre: 'Estrategia Alpha',
      descripcion: 'Optimización de rendimiento en sistemas críticos',
      estado: 'activa',
      progreso: 75
    },
    {
      id: 2,
      nombre: 'Estrategia Beta',
      descripcion: 'Implementación de nuevas funcionalidades',
      estado: 'activa',
      progreso: 45
    },
    {
      id: 3,
      nombre: 'Estrategia Gamma',
      descripcion: 'Refactorización de código legacy',
      estado: 'pausada',
      progreso: 30
    },
    {
      id: 4,
      nombre: 'Estrategia Delta',
      descripcion: 'Mejora de experiencia de usuario',
      estado: 'completada',
      progreso: 100
    }
  ])

  const getEstadoColor = (estado: Estrategia['estado']) => {
    switch (estado) {
      case 'activa':
        return 'bg-green-500/20 text-green-400 border-green-500/50'
      case 'pausada':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50'
      case 'completada':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/50'
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/50'
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">
          Panel de Estrategias
        </h2>
        <p className="text-gray-400">
          Gestiona y monitorea tus estrategias activas
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {estrategias.map((estrategia) => (
          <div
            key={estrategia.id}
            className="glass-card p-6 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {estrategia.nombre}
                </h3>
                <p className="text-gray-400 text-sm">
                  {estrategia.descripcion}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getEstadoColor(estrategia.estado)}`}>
                {estrategia.estado.charAt(0).toUpperCase() + estrategia.estado.slice(1)}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Progreso</span>
                <span className="text-white font-medium">{estrategia.progreso}%</span>
              </div>
              <div className="w-full bg-gray-700/50 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-500 rounded-full"
                  style={{ width: `${estrategia.progreso}%` }}
                />
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              <button className="flex-1 px-4 py-2 bg-blue-600/80 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition duration-200">
                Ver Detalles
              </button>
              <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-lg transition duration-200">
                Editar
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="glass-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Estrategias Activas</p>
              <p className="text-3xl font-bold text-white mt-2">
                {estrategias.filter(e => e.estado === 'activa').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Progreso Promedio</p>
              <p className="text-3xl font-bold text-white mt-2">
                {Math.round(estrategias.reduce((acc, e) => acc + e.progreso, 0) / estrategias.length)}%
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Estrategias</p>
              <p className="text-3xl font-bold text-white mt-2">
                {estrategias.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
