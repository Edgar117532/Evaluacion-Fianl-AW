
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';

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
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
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
export class RegisterPage {

  nombre = '';
  correo = '';
  password = '';
  confirmarPassword = '';

  cargando = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  registrar() {

    if (
      !this.nombre.trim() ||
      !this.correo.trim() ||
      !this.password ||
      !this.confirmarPassword
    ) {
      alert('Completa todos los campos.');
      return;
    }

    if (this.password.length < 8) {
      alert('La contraseña debe tener al menos 8 caracteres.');
      return;
    }

    if (this.password !== this.confirmarPassword) {
      alert('Las contraseñas no coinciden.');
      return;
    }

    this.cargando = true;

    this.authService.registrar({
      nombre: this.nombre.trim(),
      correo: this.correo.trim(),
      password: this.password
    }).subscribe({

      next: (respuesta) => {
        this.cargando = false;

        alert(
          respuesta.mensaje ||
          'Usuario registrado correctamente.'
        );

        this.router.navigate(['/login']);
      },

      error: (error) => {
        this.cargando = false;

        console.error('ERROR COMPLETO DEL REGISTRO:', error);
        console.error('STATUS:', error.status);
        console.error('MENSAJE:', error.message);
        console.error('RESPUESTA:', error.error);

        const mensaje =
          error.error?.mensaje ||
          'No se pudo completar el registro. Verifica la conexión con el servidor.';

        alert(
          mensaje +
          '\n\nError HTTP: ' + error.status +
          '\nDetalle: ' + error.message
        );
      }

    });
  }
}
