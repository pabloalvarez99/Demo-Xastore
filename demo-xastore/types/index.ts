export interface Usuario {
  id: string
  email: string
  nombre: string
  fecha_creacion: string
}

export interface AuthContextType {
  user: Usuario | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}
