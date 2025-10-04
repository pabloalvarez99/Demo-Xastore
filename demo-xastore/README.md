# Demo Xastore - Next.js 14 Full-Stack Application

Una aplicación web completa y production-ready construida con Next.js 14, TypeScript, TailwindCSS y Supabase.

## Stack Tecnológico

- **Frontend**: Next.js 14 con App Router
- **Lenguaje**: TypeScript (modo strict)
- **Estilos**: TailwindCSS 3.x con glassmorphism
- **Backend**: Supabase (Auth + Database)
- **Deployment**: Vercel-ready
- **Linting**: ESLint + Prettier

## Características

- ✅ Autenticación completa con Supabase Auth
- ✅ Protección de rutas con middleware
- ✅ Diseño moderno con glassmorphism effects
- ✅ Dark theme por defecto
- ✅ Responsive design (mobile-first)
- ✅ TypeScript strict mode
- ✅ Panel de control interactivo
- ✅ Componentes reutilizables

## Configuración del Proyecto

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Configurar Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_anon_key
```

### 3. Configurar Supabase

Ejecuta el siguiente SQL en el SQL Editor de Supabase:

```sql
-- Tabla usuarios
CREATE TABLE usuarios (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  nombre TEXT NOT NULL,
  fecha_creacion TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar Row Level Security
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;

-- Policy para que usuarios autenticados vean solo sus datos
CREATE POLICY "Users can view own data" ON usuarios
  FOR SELECT USING (auth.uid() = id);
```

### 4. Ejecutar en Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en [http://localhost:3000](http://localhost:3000)

## Scripts Disponibles

```bash
npm run dev        # Desarrollo
npm run build      # Build de producción
npm start          # Servidor de producción
npm run lint       # Linting
npm run format     # Formatear código
npm run type-check # Type checking
```

## Estructura del Proyecto

```
demo-xastore/
├── app/
│   ├── dashboard/         # Dashboard protegido
│   ├── login/            # Página de login
│   ├── layout.tsx        # Layout global
│   └── page.tsx          # Home page
├── components/
│   ├── auth/             # Autenticación
│   ├── ui/               # Componentes UI
│   └── ZeroTraceEstrategiasMockup.tsx
├── lib/supabase/         # Configuración Supabase
├── types/                # TypeScript types
└── middleware.ts         # Middleware de Next.js
```

## Rutas

- `/` - Landing page pública
- `/login` - Página de autenticación
- `/dashboard` - Dashboard protegido (requiere autenticación)

## Despliegue en Vercel

1. Conecta tu repositorio con Vercel
2. Configura las variables de entorno en Vercel
3. Actualiza las URLs de redirección en Supabase

## Licencia

MIT
