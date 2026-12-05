
import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Preferences } from '@capacitor/preferences';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonAvatar,
  IonButton,
  IonText
} from '@ionic/angular';

interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  foto_perfil_url?: string | null;
}

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardContent,
    IonAvatar,
    IonButton,
    IonText
  ],
})
export class ProfilePage {

  usuario: Usuario | null = null;
  fotoPreview: string | null = null;
  cargando = true;
  errorCarga = '';

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  async ionViewWillEnter() {
    await this.cargarUsuario();
  }

  async cargarUsuario() {
    this.cargando = true;
    this.errorCarga = '';
    this.cdr.detectChanges();

    try {
      const resultado = await Preferences.get({ key: 'usuario' });

      console.log('Usuario recuperado:', resultado.value);

      if (resultado.value) {
        this.usuario = JSON.parse(resultado.value);
        console.log('Usuario cargado:', this.usuario);
      } else {
        this.usuario = null;
        this.errorCarga = 'No se encontraron los datos de la sesión.';

        await this.router.navigate(['/login'], {
          replaceUrl: true
        });
      }

    } catch (error) {
      console.error('Error recuperando usuario:', error);
      this.errorCarga = 'No se pudieron recuperar los datos del perfil.';

    } finally {
      this.cargando = false;
      this.cdr.detectChanges();
    }
  }

  async seleccionarFoto() {
    try {
      const foto = await Camera.getPhoto({
        quality: 90,
        allowEditing: true,
        resultType: CameraResultType.Uri,
        source: CameraSource.Prompt
      });

      if (foto.webPath) {
        this.fotoPreview = foto.webPath;
        this.cdr.detectChanges();
      }

    } catch (error) {
      console.error('Error seleccionando fotografía:', error);
      alert('No se pudo seleccionar la fotografía.');
    }
  }

  async cerrarSesion() {
    await Preferences.remove({ key: 'token' });
    await Preferences.remove({ key: 'usuario' });

    this.usuario = null;
    this.cdr.detectChanges();

    await this.router.navigate(['/login'], {
      replaceUrl: true
    });
  }
}
