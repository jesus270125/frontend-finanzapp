import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ExpenseService } from '../../../api/expense.service';
import { ProjectService, Project } from '../../../api/project.service';
import { CategoryService, Category } from '../../../api/category.service';

@Component({
  selector: 'app-expense-insert',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './expense-insert.html',
  styleUrl: './expense-insert.css'
})
export class ExpenseInsert implements OnInit {
  formExpense: FormGroup;
  projects: Project[] = [];
  categories: Category[] = [];
  message: string = '';
  messageType: 'success' | 'error' | 'warning' = 'error';
  loading: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private expenseService: ExpenseService,
    private projectService: ProjectService,
    private categoryService: CategoryService,
    private router: Router
  ) {
    this.formExpense = this.formBuilder.group({
      'description': ['', [Validators.required]],
      'amount': ['', [Validators.required, Validators.min(0.01)]],
      'expenseDate': ['', [Validators.required]],
      'responsibleName': ['', [Validators.required]],
      'idProject': ['', [Validators.required]],
      'idCategory': ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadProjects();
    this.loadCategories();
  }

  loadProjects(): void {
    this.projectService.getAllProjects().subscribe({
      next: (response) => {
        if (response.type === 'success') {
          this.projects = response.listProject;
        }
      }
    });
  }

  loadCategories(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (response) => {
        if (response.type === 'success') {
          this.categories = response.listCategory;
        }
      }
    });
  }

  createExpense(): void {
    if (this.formExpense.invalid) {
      this.message = 'Por favor complete todos los campos correctamente';
      this.messageType = 'error';
      return;
    }

    this.loading = true;
    this.message = '';

    const request = {
      description: this.formExpense.value.description,
      amount: parseFloat(this.formExpense.value.amount),
      expenseDate: this.formExpense.value.expenseDate,
      responsibleName: this.formExpense.value.responsibleName,
      idProject: this.formExpense.value.idProject,
      idCategory: this.formExpense.value.idCategory
    };

    this.expenseService.createExpense(request).subscribe({
      next: (response) => {
        if (response.type === 'success') {
          this.message = 'Gasto registrado exitosamente';
          this.messageType = 'success';
          setTimeout(() => {
            this.router.navigate(['/projects']);
          }, 1500);
        } else {
          // MENSAJE DEL FRENO DE SEGURIDAD
          this.message = response.listMessage.join(', ');
          this.messageType = 'error';
        }
        this.loading = false;
      },
      error: (error) => {
        this.message = 'Error al registrar el gasto';
        this.messageType = 'error';
        this.loading = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/projects']);
  }

  getSelectedProject(): Project | undefined {
    const projectId = this.formExpense.value.idProject;
    return this.projects.find(p => p.idProject === projectId);
  }
}
