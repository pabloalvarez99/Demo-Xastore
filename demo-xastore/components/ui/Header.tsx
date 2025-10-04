'use client'

import { useAuth } from '@/components/auth/AuthProvider'
import { usePathname } from 'next/navigation'

export default function Header() {
  const { user, signOut } = useAuth()
  const pathname = usePathname()

  return (
    <header className="glass-header fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-white">
              Demo Xastore
            </h1>
          </div>

          <nav className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-gray-300 text-sm">
                  {user.email}
                </span>
                <button
                  onClick={signOut}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600/80 hover:bg-red-700 rounded-lg transition duration-200"
                >
                  Cerrar Sesión
                </button>
              </>
            ) : (
              pathname !== '/login' && (
                <a
                  href="/login"
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600/80 hover:bg-blue-700 rounded-lg transition duration-200"
                >
                  Iniciar Sesión
                </a>
              )
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}
