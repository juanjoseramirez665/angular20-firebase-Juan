import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

/**
 * Componente de autenticación con Google
 * Selector: app-auth
 *
 * Características:
 * - Autenticación con Google usando Firebase
 * - Manejo completo de errores específicos de Firebase
 * - UI responsiva con diseño moderno
 * - Estado de carga durante autenticación
 * - Mensajes de error personalizados
 */
@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css'
})
export class Auth {
  // ============ Inyección de Dependencias ============
  private authService = inject(AuthService);
  private router = inject(Router);

  // ============ Propiedades Públicas ============
  /**
   * Indica si se está realizando una autenticación
   * Se utiliza para deshabilitar el botón y mostrar loading
   */
  autenticando: boolean = false;

  /**
   * Almacena el mensaje de error a mostrar en la UI
   * Se limpia al intentar una nueva autenticación
   */
  mensajeError: string = '';

  // ============ Métodos Públicos ============
  /**
   * Inicia sesión con Google usando Firebase Authentication
   *
   * Flujo:
   * 1. Limpia errores previos y establece estado de carga
   * 2. Llama al servicio de autenticación
   * 3. Si es exitoso, navega a /chat
   * 4. Si hay error, muestra mensaje personalizado según código de error Firebase
   * 5. Siempre resetea el estado de carga en finally
   */
  async iniciarSesionConGoogle(): Promise<void> {
    // Limpiar errores previos y establecer estado de carga
    this.mensajeError = '';
    this.autenticando = true;

    try {
      // Llamar al servicio de autenticación con Google
      // Nota: Asegúrate de que AuthService tenga el método iniciarSesionConGoogle implementado
      // Alternativamente, puedes usar cualquier otro método que retorne el usuario autenticado
      const usuario = await this.authService.iniciarSesionConGoogle();

      // Si la autenticación fue exitosa, navegar al chat
      if (usuario) {
        console.log('✅ Autenticación exitosa:', usuario.nombre);
        await this.router.navigate(['/chat']);
      } else {
        this.mensajeError = 'No se pudo obtener la información del usuario';
        console.error('❌ No se obtuvo información del usuario');
      }
    } catch (error: any) {
      // Manejar errores específicos de Firebase
      console.error('❌ Error durante la autenticación:', error);

      // Mapear códigos de error de Firebase a mensajes amigables
      switch (error.code) {
        case 'auth/popup-closed-by-user':
        case 'auth/popup-closed':
          this.mensajeError = 'Has cerrado la ventana de autenticación. Intenta de nuevo.';
          break;
        case 'auth/popup-blocked':
          this.mensajeError = 'Tu navegador bloqueó la ventana de autenticación. Permite popups y vuelve a intentar.';
          break;
        case 'auth/network-request-failed':
        case 'auth/network-error':
          this.mensajeError = 'Error de conexión. Verifica tu internet y vuelve a intentar.';
          break;
        case 'auth/cancelled-popup-request':
          this.mensajeError = 'La solicitud fue cancelada. Intenta de nuevo.';
          break;
        default:
          this.mensajeError = error.message || 'Error al iniciar sesión. Por favor intenta de nuevo.';
      }
    } finally {
      // Siempre resetear el estado de carga
      this.autenticando = false;
    }
  }
}
