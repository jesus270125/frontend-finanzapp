import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../api/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    CommonModule,
    RouterModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  formLogin: FormGroup;
  errorMessage: string = '';
  loading: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    // Limpiar localStorage al cargar login
    localStorage.clear();
    
    this.formLogin = this.formBuilder.group({
      'userName': ['', [Validators.required]],
      'password': ['', [Validators.required]]
    });
  }

  login(): void {
    if (this.formLogin.invalid) {
      this.errorMessage = 'Por favor complete todos los campos';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const request = {
      userName: this.formLogin.value.userName,
      password: this.formLogin.value.password
    };

    this.authService.login(request).subscribe({
      next: (response) => {
        if (response.type === 'success') {
          this.authService.saveToken(response.token);
          this.authService.saveUserInfo(response.userName, response.role);
          
          // Redirigir según el rol
          if (response.role === 'ADMINISTRATOR') {
            this.router.navigate(['/dashboard']);
          } else {
            this.router.navigate(['/projects']);
          }
        } else {
          this.errorMessage = response.listMessage.join(', ');
        }
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = 'Error al conectar con el servidor';
        this.loading = false;
      }
    });
  }
}
