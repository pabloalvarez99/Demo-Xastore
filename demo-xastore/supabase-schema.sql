-- =====================================================
-- Demo Xastore - Supabase Database Schema
-- =====================================================

-- Tabla usuarios
-- Esta tabla almacena información básica de los usuarios
CREATE TABLE IF NOT EXISTS usuarios (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  nombre TEXT NOT NULL,
  fecha_creacion TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar Row Level Security (RLS)
-- Esto asegura que los usuarios solo puedan ver sus propios datos
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;

-- Policy para SELECT: Los usuarios autenticados pueden ver solo sus propios datos
CREATE POLICY "Users can view own data" ON usuarios
  FOR SELECT
  USING (auth.uid() = id);

-- Policy para INSERT: Los usuarios pueden crear su propio registro
CREATE POLICY "Users can insert own data" ON usuarios
  FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Policy para UPDATE: Los usuarios pueden actualizar solo sus propios datos
CREATE POLICY "Users can update own data" ON usuarios
  FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- =====================================================
-- Funciones útiles (Opcional)
-- =====================================================

-- Función para obtener el perfil del usuario actual
CREATE OR REPLACE FUNCTION get_current_user_profile()
RETURNS TABLE (
  id UUID,
  email TEXT,
  nombre TEXT,
  fecha_creacion TIMESTAMP WITH TIME ZONE
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT
    u.id,
    u.email,
    u.nombre,
    u.fecha_creacion
  FROM usuarios u
  WHERE u.id = auth.uid();
END;
$$;

-- =====================================================
-- Triggers (Opcional)
-- =====================================================

-- Trigger para crear automáticamente un registro en usuarios cuando se registra un nuevo usuario
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  INSERT INTO public.usuarios (id, email, nombre)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'nombre', split_part(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$$;

-- Crear el trigger en la tabla auth.users
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- =====================================================
-- Índices para mejorar el rendimiento
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_usuarios_email ON usuarios(email);
CREATE INDEX IF NOT EXISTS idx_usuarios_fecha_creacion ON usuarios(fecha_creacion DESC);

-- =====================================================
-- Comentarios en las tablas
-- =====================================================

COMMENT ON TABLE usuarios IS 'Tabla que almacena la información de perfil de los usuarios';
COMMENT ON COLUMN usuarios.id IS 'ID único del usuario (UUID), corresponde con auth.users.id';
COMMENT ON COLUMN usuarios.email IS 'Email del usuario';
COMMENT ON COLUMN usuarios.nombre IS 'Nombre completo o nombre de usuario';
COMMENT ON COLUMN usuarios.fecha_creacion IS 'Fecha y hora de creación del registro';
