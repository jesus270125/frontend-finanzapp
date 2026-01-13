import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ProjectService } from '../../../api/project.service';
import { ExpenseService } from '../../../api/expense.service';
import { AuthService } from '../../../api/auth.service';
import { CategoryBudgetService, CategoryBudget } from '../../../api/category-budget.service';
import { CategoryService } from '../../../api/category.service';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './project-detail.html',
  styleUrls: ['./project-detail.css']
})
export class ProjectDetail implements OnInit {
  project: any = null;
  expenses: any[] = [];
  loading = true;
  userName = '';
  userRole = '';
  
  // Presupuestos por categoría
  categoryBudgets: CategoryBudget[] = [];
  availableCategories: any[] = [];
  showBudgetForm = false;
  budgetForm = {
    idCategory: '',
    allocatedBudget: 0
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private projectService: ProjectService,
    private expenseService: ExpenseService,
    private authService: AuthService,
    private categoryBudgetService: CategoryBudgetService,
    private categoryService: CategoryService
  ) {
    this.userName = localStorage.getItem('finanzapp_user') || '';
    this.userRole = localStorage.getItem('finanzapp_role') || '';
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProjectDetail(id);
      this.loadExpenses(id);
      this.loadCategoryBudgets(id);
      this.loadCategories();
    }
  }

  loadProjectDetail(id: string) {
    this.projectService.getProjectById(id).subscribe({
      next: (response) => {
        console.log('Project detail response:', response);
        if (response.type === 'success' && response.project) {
          this.project = response.project;
        } else {
          console.error('Project not found or invalid response');
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar proyecto:', error);
        this.loading = false;
      }
    });
  }

  loadExpenses(idProject: string) {
    this.expenseService.getExpensesByProject(idProject).subscribe({
      next: (response) => {
        console.log('Expenses response:', response);
        if (response.type === 'success' && response.listExpense) {
          this.expenses = response.listExpense;
        }
      },
      error: (error) => {
        console.error('Error al cargar gastos:', error);
      }
    });
  }

  getStatusText(status: string): string {
    const statusMap: any = {
      'GREEN': 'SALUDABLE',
      'YELLOW': 'EN ALERTA',
      'RED': 'CRÍTICO'
    };
    return statusMap[status] || status;
  }

  getStatusClass(status: string): string {
    return status?.toLowerCase() || '';
  }

  canRegisterExpense(): boolean {
    return this.userRole === 'PROJECT_MANAGER';
  }

  canManageVisibility(): boolean {
    return this.userRole === 'ADMINISTRATOR' || this.userRole === 'PROJECT_MANAGER';
  }

  canGenerateReport(): boolean {
    return this.userRole === 'ADMINISTRATOR' || this.userRole === 'PROJECT_MANAGER';
  }

  generateReport() {
    if (!this.project || !this.project.idProject) {
      alert('Error: No se pudo cargar el proyecto');
      return;
    }

    const token = localStorage.getItem('finanzapp_token');
    const url = `http://localhost:8080/projects/${this.project.idProject}/report`;
    
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    this.http.get(url, { 
      headers: headers, 
      responseType: 'blob' 
    }).subscribe({
      next: (blob) => {
        // Crear URL temporal del blob
        const blobUrl = window.URL.createObjectURL(blob);
        
        // Abrir en nueva pestaña
        window.open(blobUrl, '_blank');
        
        // Limpiar URL después de un tiempo
        setTimeout(() => {
          window.URL.revokeObjectURL(blobUrl);
        }, 1000);
      },
      error: (error) => {
        console.error('Error al generar reporte:', error);
        alert('Error al generar el reporte PDF');
      }
    });
  }

  exportToExcel() {
    if (!this.project || !this.project.idProject) {
      alert('Error: No se pudo cargar el proyecto');
      return;
    }

    this.projectService.exportProjectToExcel(this.project.idProject).subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `gastos-${this.project.name}.xlsx`;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (error: any) => {
        console.error('Error al exportar:', error);
        alert('Error al exportar el proyecto a Excel');
      }
    });
  }

  toggleVisibility() {
    if (!this.project || !this.project.idProject) {
      return;
    }

    const newVisibility = !this.project.visible;
    const message = newVisibility 
      ? '¿Quieres hacer este proyecto visible para los VIEWERS?' 
      : '¿Quieres ocultar este proyecto a los VIEWERS?';

    if (!confirm(message)) {
      return;
    }

    this.projectService.updateVisibility(this.project.idProject, newVisibility).subscribe({
      next: (response) => {
        if (response.type === 'success') {
          this.project.visible = newVisibility;
          alert('Visibilidad actualizada correctamente');
        } else {
          alert('Error al actualizar visibilidad');
        }
      },
      error: (error) => {
        console.error('Error:', error);
        alert('Error al actualizar visibilidad');
      }
    });
  }

  goBack() {
    this.router.navigate(['/projects']);
  }

  addExpense() {
    if (!this.project || !this.project.idProject) {
      alert('Error: No se pudo cargar el proyecto');
      return;
    }
    this.router.navigate(['/expenses/new'], { 
      queryParams: { projectId: this.project.idProject } 
    });
  }

  logout() {
    localStorage.removeItem('finanzapp_token');
    localStorage.removeItem('finanzapp_user');
    localStorage.removeItem('finanzapp_role');
    this.router.navigate(['/login']);
  }
  
  // Métodos para presupuestos por categoría
  loadCategoryBudgets(idProject: string): void {
    this.categoryBudgetService.getBudgetsByProject(idProject).subscribe({
      next: (response: any) => {
        if (response.type === 'success') {
          this.categoryBudgets = response.categoryBudgets || [];
        }
      },
      error: (error: any) => {
        console.error('Error al cargar presupuestos:', error);
      }
    });
  }
  
  loadCategories(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (response: any) => {
        if (response.type === 'success') {
          this.availableCategories = response.listCategory || [];
        }
      },
      error: (error: any) => {
        console.error('Error al cargar categorías:', error);
      }
    });
  }
  
  toggleBudgetForm(): void {
    this.showBudgetForm = !this.showBudgetForm;
    if (!this.showBudgetForm) {
      this.budgetForm = { idCategory: '', allocatedBudget: 0 };
    }
  }
  
  saveBudget(): void {
    if (!this.budgetForm.idCategory || this.budgetForm.allocatedBudget <= 0) {
      alert('Por favor complete todos los campos');
      return;
    }
    
    if (!this.project || !this.project.idProject) {
      alert('Error: No se pudo cargar el proyecto');
      return;
    }
    
    const request = {
      idProject: this.project.idProject,
      idCategory: this.budgetForm.idCategory,
      allocatedBudget: this.budgetForm.allocatedBudget
    };
    
    this.categoryBudgetService.assignBudget(request).subscribe({
      next: (response: any) => {
        if (response.type === 'success') {
          alert('Presupuesto asignado exitosamente');
          this.loadCategoryBudgets(this.project.idProject);
          this.toggleBudgetForm();
        } else {
          alert('Error: ' + response.listMessage.join(', '));
        }
      },
      error: (error: any) => {
        alert('Error al asignar presupuesto');
      }
    });
  }
  
  deleteBudget(idBudget: string, categoryName: string): void {
    if (confirm(`¿Eliminar presupuesto de "${categoryName}"?`)) {
      this.categoryBudgetService.deleteBudget(idBudget).subscribe({
        next: (response: any) => {
          if (response.type === 'success') {
            alert('Presupuesto eliminado');
            this.loadCategoryBudgets(this.project.idProject);
          } else {
            alert('Error: ' + response.listMessage.join(', '));
          }
        },
        error: (error: any) => {
          alert('Error al eliminar presupuesto');
        }
      });
    }
  }
  
  canManageBudgets(): boolean {
    return this.userRole === 'ADMINISTRATOR' || this.userRole === 'PROJECT_MANAGER';
  }
  
  getBudgetStatusClass(status: string): string {
    return `status-${status.toLowerCase()}`;
  }
  
  getBudgetStatusText(status: string): string {
    const texts: any = {
      'GREEN': 'Saludable',
      'YELLOW': 'Atención',
      'RED': 'Crítico'
    };
    return texts[status] || status;
  }
}
