import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {
  formRegister: FormGroup;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private http: HttpClient
  ) {
    this.formRegister = this.fb.group({
      userName: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      requestedRole: ['PROJECT_MANAGER', Validators.required]
    });
  }

  register() {
    if (this.formRegister.invalid) {
      this.errorMessage = 'Por favor complete todos los campos correctamente';
      return;
    }

    this.http.post<any>('http://localhost:8080/user-requests', this.formRegister.value)
      .subscribe({
        next: (response) => {
          if (response.type === 'success') {
            this.successMessage = 'Solicitud enviada exitosamente. Espere la aprobación del administrador.';
            this.formRegister.reset({ requestedRole: 'PROJECT_MANAGER' });
            setTimeout(() => {
              this.router.navigate(['/login']);
            }, 3000);
          } else {
            this.errorMessage = response.listMessage[0] || 'Error al enviar solicitud';
          }
        },
        error: (error) => {
          console.error('Error:', error);
          this.errorMessage = 'Error al enviar solicitud';
        }
      });
  }
}
