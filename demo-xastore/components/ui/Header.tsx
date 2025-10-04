import Link from 'next/link'

export default function Header() {
  return (
    <header className="glass-header fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/">
              <h1 className="text-xl font-bold text-white cursor-pointer hover:text-blue-400 transition">
                Demo Xastore
              </h1>
            </Link>
          </div>

          <nav className="flex items-center space-x-4">
            <Link
              href="/"
              className="text-gray-300 hover:text-white transition text-sm"
            >
              Inicio
            </Link>
            <Link
              href="/dashboard"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600/80 hover:bg-blue-700 rounded-lg transition duration-200"
            >
              Dashboard
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
