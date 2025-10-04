import ZeroTraceEstrategiasMockup from '@/components/ZeroTraceEstrategiasMockup'

export default function DashboardPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="glass-card p-6">
            <h1 className="text-3xl font-bold text-white mb-2">
              Panel de Estrategias
            </h1>
            <p className="text-gray-400">
              Acceso público al panel de control
            </p>
          </div>
        </div>

        <ZeroTraceEstrategiasMockup />
      </div>
    </div>
  )
}
