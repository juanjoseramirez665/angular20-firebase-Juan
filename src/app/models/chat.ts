export interface MensajeChat {
  id?: string;
  tipo: 'usuario' | 'asistente';
  contenido: string;
  fechaEnvio: Date;
  estado?: 'enviado' | 'error';
}

export interface ConversacionChat {
  id?: string;
  usuarioId: string;
  mensajes: MensajeChat[];
  fechaCreacion: Date;
  ultimaActividad: Date;
  titulo?: string;
}
