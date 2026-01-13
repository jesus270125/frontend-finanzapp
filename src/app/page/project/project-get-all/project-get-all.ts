import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProjectService, Project } from '../../../api/project.service';
import { AuthService } from '../../../api/auth.service';

@Component({
  selector: 'app-project-get-all',
  imports: [CommonModule, FormsModule],
  templateUrl: './project-get-all.html',
  styleUrl: './project-get-all.css'
})
export class ProjectGetAll implements OnInit {
  projects: Project[] = [];
  loading: boolean = false;
  userName: string = '';
  userRole: string = '';
  searchText: string = '';
  statusFilter: string = '';

  constructor(
    private projectService: ProjectService,
    private authService: AuthService,
    private router: Router
  ) {
    this.userName = this.authService.getUserName() || '';
    this.userRole = localStorage.getItem('finanzapp_role') || '';
  }

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.loading = true;
    this.projectService.getAllProjects(this.searchText, this.statusFilter).subscribe({
      next: (response) => {
        if (response.type === 'success') {
          this.projects = response.listProject;
        }
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
      }
    });
  }

  onFilterChange(): void {
    this.loadProjects();
  }

  viewDetail(projectId: string): void {
    this.router.navigate(['/projects', projectId]);
  }

  newProject(): void {
    this.router.navigate(['/projects/new']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  canCreate(): boolean {
    return this.authService.hasRole('ADMINISTRATOR');
  }

  canDelete(): boolean {
    return this.authService.hasRole('ADMINISTRATOR');
  }

  canExport(): boolean {
    return this.authService.hasRole('ADMINISTRATOR') || this.authService.hasRole('PROJECT_MANAGER');
  }

  exportProjectToExcel(projectId: string, projectName: string): void {
    this.projectService.exportProjectToExcel(projectId).subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `gastos-proyecto-${projectName}.xlsx`;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (error: any) => {
        alert('Error al exportar el proyecto a Excel');
      }
    });
  }

  exportAllToExcel(): void {
    this.projectService.exportAllExpensesToExcel().subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `todos-los-gastos.xlsx`;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (error: any) => {
        alert('Error al exportar todos los gastos a Excel');
      }
    });
  }

  deleteProject(projectId: string, projectName: string): void {
    if (confirm(`¿Estás seguro de eliminar el proyecto "${projectName}"? Esta acción no se puede deshacer.`)) {
      this.projectService.deleteProject(projectId).subscribe({
        next: (response) => {
          if (response.type === 'success') {
            alert('Proyecto eliminado exitosamente');
            this.loadProjects();
          } else {
            alert('Error: ' + response.listMessage.join(', '));
          }
        },
        error: (error) => {
          alert('Error al eliminar el proyecto');
        }
      });
    }
  }

  getStatusClass(status: string): string {
    return `status-${status.toLowerCase()}`;
  }

  getStatusText(status: string): string {
    const texts: any = {
      'GREEN': 'Saludable',
      'YELLOW': 'Precaución',
      'RED': 'Crítico'
    };
    return texts[status] || status;
  }
}
