import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Expense {
  idExpense: string;
  description: string;
  amount: number;
  expenseDate: string;
  responsibleName: string;
  idProject: string;
  projectName: string;
  idCategory: string;
  categoryName: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExpenseRequest {
  description: string;
  amount: number;
  expenseDate: string;
  responsibleName: string;
  idProject: string;
  idCategory: string;
}

export interface ExpenseResponse {
  type: string;
  expense: Expense;
  listMessage: string[];
}

export interface ExpenseListResponse {
  type: string;
  listExpense: Expense[];
  listMessage: string[];
}

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {
  private url = `${environment.apiUrl}/expenses`;

  constructor(private http: HttpClient) {}

  createExpense(request: ExpenseRequest): Observable<ExpenseResponse> {
    return this.http.post<ExpenseResponse>(this.url, request);
  }

  getExpensesByProject(projectId: string): Observable<ExpenseListResponse> {
    return this.http.get<ExpenseListResponse>(`${this.url}/by-project/${projectId}`);
  }

  getAllExpenses(): Observable<ExpenseListResponse> {
    return this.http.get<ExpenseListResponse>(this.url);
  }
}
