import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface CategoryBudget {
  idCategoryBudget: string;
  idProject: string;
  projectName: string;
  idCategory: string;
  categoryName: string;
  allocatedBudget: number;
  spentAmount: number;
  availableBudget: number;
  usagePercentage: number;
  status: 'GREEN' | 'YELLOW' | 'RED';
}

export interface CategoryBudgetRequest {
  idProject: string;
  idCategory: string;
  allocatedBudget: number;
}

export interface CategoryBudgetListResponse {
  type: string;
  categoryBudgets: CategoryBudget[];
  listMessage: string[];
}

export interface CategoryBudgetResponse {
  type: string;
  listMessage: string[];
}

@Injectable({
  providedIn: 'root'
})
export class CategoryBudgetService {
  private url = `${environment.apiUrl}/category-budgets`;

  constructor(private http: HttpClient) {}

  assignBudget(request: CategoryBudgetRequest): Observable<CategoryBudgetResponse> {
    return this.http.post<CategoryBudgetResponse>(this.url, request);
  }

  getBudgetsByProject(idProject: string): Observable<CategoryBudgetListResponse> {
    return this.http.get<CategoryBudgetListResponse>(`${this.url}/project/${idProject}`);
  }

  deleteBudget(id: string): Observable<CategoryBudgetResponse> {
    return this.http.delete<CategoryBudgetResponse>(`${this.url}/${id}`);
  }
}
