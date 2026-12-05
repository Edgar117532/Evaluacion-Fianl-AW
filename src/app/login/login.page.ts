
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { Preferences } from '@capacitor/preferences';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonInput,
  IonButton,
  IonText,
  IonCard,
  IonCardContent
} from '@ionic/angular';

import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonInput,
    IonButton,
    IonText,
    IonCard,
    IonCardContent
  ],
})
export class LoginPage {

  correo = '';
  password = '';
  cargando = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  iniciarSesion() {
    if (!this.correo.trim() || !this.password) {
      alert('Ingresa tu correo y contraseña.');
      return;
    }

    this.cargando = true;

    this.authService.iniciarSesion({
      correo: this.correo.trim(),
      password: this.password
    }).subscribe({
      next: async (respuesta) => {
        this.cargando = false;

        console.log('RESPUESTA DEL SERVIDOR:', respuesta);
        console.log('DATOS DEL USUARIO:', respuesta.usuario);
        if (!respuesta.token) {
          alert('El servidor no devolvió un token de sesión.');
          return;
        }

        try {
          await Preferences.set({
            key: 'token',
            value: respuesta.token
          });

          if (respuesta.usuario) {
            await Preferences.set({
              key: 'usuario',
              value: JSON.stringify(respuesta.usuario)
            });
          }

          alert('Inicio de sesión exitoso.');
          this.router.navigate(['/profile']);

        } catch (error) {
          console.error('Error guardando la sesión:', error);
          alert('No se pudo guardar la sesión.');
        }
      },

      error: (error) => {
        this.cargando = false;
        console.error('Error en el inicio de sesión:', error);

        const mensaje = error.error?.mensaje ||
          error.error?.error ||
          'Credenciales incorrectas o error de conexión.';

        alert(mensaje);
      }
    });
  }
}
