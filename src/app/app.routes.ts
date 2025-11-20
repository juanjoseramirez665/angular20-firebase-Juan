import { Routes } from '@angular/router';
import { Auth } from './components/auth/auth';
import { Chat } from './components/chat/chat';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/auth',
    pathMatch: 'full'
  },
  {
    path: 'auth',
    component: Auth,
    title: "Iniciar sesión - Chat Asistente"
  },
  {
    path: 'chat',
    component: Chat,
    title: "Chat - Asistente"
  },
  {
    path: '**',
    redirectTo: '/auth'
  }
];
