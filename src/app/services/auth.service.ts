
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  foto_perfil_url?: string | null;
}

export interface AuthResponse {
  mensaje: string;
  token?: string;
  usuario?: Usuario;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://192.168.1.7:3000/api/auth';

  constructor(private http: HttpClient) {}

  registrar(datos: {
    nombre: string;
    correo: string;
    password: string;
  }): Observable<AuthResponse> {

    return this.http.post<AuthResponse>(
      `${this.apiUrl}/registro`,
      datos
    );
  }

  iniciarSesion(datos: {
    correo: string;
    password: string;
  }): Observable<AuthResponse> {

    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`,
      datos
    );
  }
}
