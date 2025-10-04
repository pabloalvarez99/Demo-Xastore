'use client'

import { useAuth } from '@/components/auth/AuthProvider'
import ZeroTraceEstrategiasMockup from '@/components/ZeroTraceEstrategiasMockup'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <div className="glass-card p-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
          <p className="text-white mt-4">Cargando...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="glass-card p-6">
            <h1 className="text-3xl font-bold text-white mb-2">
              Bienvenido, {user.nombre || user.email}
            </h1>
            <p className="text-gray-400">
              Este es tu panel de control personalizado
            </p>
          </div>
        </div>

        <ZeroTraceEstrategiasMockup />
      </div>
    </div>
  )
}
