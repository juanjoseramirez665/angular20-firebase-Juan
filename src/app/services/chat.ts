import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { MensajeChat } from '../models';


@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private mensajesSubject = new BehaviorSubject<MensajeChat[]>([]);
  public mensajes$ = this.mensajesSubject.asObservable();

  private asistenteRespondiendo = new BehaviorSubject<boolean>(false);
  public asistenteRespondiendo$ = this.asistenteRespondiendo.asObservable();

  constructor() {}

  /**
   * Inicializa el chat con el ID del usuario y carga mensajes de bienvenida
   */
  async inicializarChat(usuarioId: string): Promise<void> {
    // Cargar historial con mensajes de bienvenida
    const mensajesIniciales: MensajeChat[] = [
      {
        tipo: 'asistente',
        contenido: '¡Hola! Soy tu asistente virtual 🤖',
        fechaEnvio: new Date(Date.now() - 5000),
        estado: 'enviado'
      },
      {
        tipo: 'asistente',
        contenido: 'Puedo ayudarte con preguntas, programación, tareas cotidianas y mucho más. 💡',
        fechaEnvio: new Date(Date.now() - 3000),
        estado: 'enviado'
      },
      {
        tipo: 'asistente',
        contenido: '📝 **Consejo:** Sé específico en tus preguntas para obtener mejores respuestas.',
        fechaEnvio: new Date(),
        estado: 'enviado'
      }
    ];

    this.mensajesSubject.next(mensajesIniciales);
  }

  /**
   * Envía un mensaje y obtiene respuesta del asistente
   */
  async enviarMensaje(contenido: string): Promise<void> {
    try {
      // Agregar mensaje del usuario
      const nuevoMensaje: MensajeChat = {
        tipo: 'usuario',
        contenido,
        fechaEnvio: new Date(),
        estado: 'enviado'
      };

      const mensajesActuales = this.mensajesSubject.value;
      this.mensajesSubject.next([...mensajesActuales, nuevoMensaje]);

      // Simular respuesta del asistente
      this.asistenteRespondiendo.next(true);

      // Simular delay de respuesta
      await new Promise(resolve => setTimeout(resolve, 1500));

      const respuesta: MensajeChat = {
        tipo: 'asistente',
        contenido: '👋 He recibido tu mensaje: *' + contenido + '* - Esta es una respuesta simulada. Para integraciones reales, conectaré con la API de Gemini o ChatGPT.',
        fechaEnvio: new Date(),
        estado: 'enviado'
      };

      this.mensajesSubject.next([...this.mensajesSubject.value, respuesta]);
      this.asistenteRespondiendo.next(false);
    } catch (error) {
      console.error('Error al enviar mensaje:', error);
      this.asistenteRespondiendo.next(false);
      throw error;
    }
  }

  /**
   * Limpia el chat
   */
  limpiarChat(): void {
    this.mensajesSubject.next([]);
    this.asistenteRespondiendo.next(false);
  }
}
