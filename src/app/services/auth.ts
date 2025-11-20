import { Injectable } from '@angular/core';

export interface UsuarioAuth {
  uid: string;
  nombre: string;
  email: string;
  foto?: string;
}

/**
 * Servicio de autenticación con Firebase
 * Maneja la autenticación con Google y la gestión del usuario
 */
@Injectable({
  providedIn: 'root',
})
export class AuthService {

  /**
   * Inicia sesión con Google usando Firebase Authentication
   * @returns Promise<UsuarioAuth> - Datos del usuario autenticado
   * @throws Error - Si hay problema con la autenticación
   */
  async iniciarSesionConGoogle(): Promise<UsuarioAuth> {
    try {
      // TODO: Integrar con Firebase cuando esté configurado
      // Por ahora retornamos un usuario de prueba para demostración

      // Simulación de la llamada a Firebase
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Usuario de prueba
      const usuario: UsuarioAuth = {
        uid: 'test-user-123',
        nombre: 'Usuario de Prueba',
        email: 'usuario@example.com',
        foto: 'https://via.placeholder.com/150'
      };

      return usuario;
    } catch (error: any) {
      console.error('Error en iniciarSesionConGoogle:', error);
      throw error;
    }
  }
}
