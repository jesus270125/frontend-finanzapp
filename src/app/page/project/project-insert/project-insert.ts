import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProjectService } from '../../../api/project.service';
import { UserService, Manager } from '../../../api/user.service';

@Component({
  selector: 'app-project-insert',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './project-insert.html',
  styleUrl: './project-insert.css'
})
export class ProjectInsert implements OnInit {
  formProject: FormGroup;
  managers: Manager[] = [];
  message: string = '';
  messageType: 'success' | 'error' = 'error';
  loading: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private projectService: ProjectService,
    private userService: UserService,
    private router: Router
  ) {
    this.formProject = this.formBuilder.group({
      'name': ['', [Validators.required]],
      'clientName': ['', [Validators.required]],
      'assignedManager': ['', [Validators.required]],
      'totalBudget': ['', [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {
    this.loadManagers();
  }

  loadManagers(): void {
    this.userService.getManagers().subscribe({
      next: (response) => {
        if (response.type === 'success') {
          this.managers = response.listUser;
        }
      },
      error: (error) => {
        console.error('Error al cargar managers:', error);
      }
    });
  }

  createProject(): void {
    if (this.formProject.invalid) {
      this.message = 'Por favor complete todos los campos correctamente';
      this.messageType = 'error';
      return;
    }

    this.loading = true;
    this.message = '';

    const request = {
      name: this.formProject.value.name,
      clientName: this.formProject.value.clientName,
      assignedManager: this.formProject.value.assignedManager,
      totalBudget: parseFloat(this.formProject.value.totalBudget)
    };

    this.projectService.createProject(request).subscribe({
      next: (response) => {
        if (response.type === 'success') {
          this.message = 'Proyecto creado exitosamente';
          this.messageType = 'success';
          setTimeout(() => {
            this.router.navigate(['/projects']);
          }, 1500);
        } else {
          this.message = response.listMessage.join(', ');
          this.messageType = 'error';
        }
        this.loading = false;
      },
      error: (error) => {
        this.message = 'Error al crear el proyecto';
        this.messageType = 'error';
        this.loading = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/projects']);
  }
}
