export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      usuarios: {
        Row: {
          id: string
          email: string
          nombre: string
          fecha_creacion: string
        }
        Insert: {
          id?: string
          email: string
          nombre: string
          fecha_creacion?: string
        }
        Update: {
          id?: string
          email?: string
          nombre?: string
          fecha_creacion?: string
        }
      }
    }
  }
}
