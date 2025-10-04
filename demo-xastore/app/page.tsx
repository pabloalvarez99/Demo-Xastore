import Link from "next/link";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold text-white">
            Bienvenido a
            <span className="block bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Demo Xastore
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto">
            Aplicación full-stack construida con Next.js 14, TypeScript, TailwindCSS y Supabase
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
          <Link
            href="/login"
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Iniciar Sesión
          </Link>
          <Link
            href="/dashboard"
            className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-medium rounded-lg transition duration-200 border border-white/20"
          >
            Ir al Dashboard
          </Link>
        </div>

        <div className="pt-12">
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold text-white mb-4">
              Stack Tecnológico
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-gray-300">
              <div className="p-4 bg-white/5 rounded-lg">
                <p className="font-semibold">Next.js 14</p>
                <p className="text-sm text-gray-400">App Router</p>
              </div>
              <div className="p-4 bg-white/5 rounded-lg">
                <p className="font-semibold">TypeScript</p>
                <p className="text-sm text-gray-400">Type Safety</p>
              </div>
              <div className="p-4 bg-white/5 rounded-lg">
                <p className="font-semibold">TailwindCSS</p>
                <p className="text-sm text-gray-400">Styling</p>
              </div>
              <div className="p-4 bg-white/5 rounded-lg">
                <p className="font-semibold">Supabase</p>
                <p className="text-sm text-gray-400">Backend</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
