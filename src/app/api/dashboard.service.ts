import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface CategoryExpenseStats {
  categoryName: string;
  totalAmount: number;
  expenseCount: number;
}

export interface ProjectExpenseStats {
  projectName: string;
  totalSpent: number;
  totalBudget: number;
  usagePercentage: number;
  status: 'GREEN' | 'YELLOW' | 'RED';
}

export interface MonthlyExpenseStats {
  month: string;
  totalSpent: number;
  totalBudget: number;
}

export interface CategoryDistribution {
  categoryName: string;
  amount: number;
  percentage: number;
}

export interface ProjectComparison {
  projectName: string;
  budget: number;
  spent: number;
  status: string;
}

export interface DashboardStats {
  totalProjects: number;
  greenProjects: number;
  yellowProjects: number;
  redProjects: number;
  totalExpenses: number;
  totalSpent: number;
  totalBudget: number;
  availableBudget: number;
  usagePercentage: number;
  topCategories: CategoryExpenseStats[];
  topProjects: ProjectExpenseStats[];
  monthlyTrends: MonthlyExpenseStats[];
  categoryDistribution: CategoryDistribution[];
  projectComparisons: ProjectComparison[];
}

export interface DashboardResponse {
  type: string;
  stats: DashboardStats;
  listMessage: string[];
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private url = `${environment.apiUrl}/dashboard`;

  constructor(private http: HttpClient) {}

  getStatistics(): Observable<DashboardResponse> {
    return this.http.get<DashboardResponse>(`${this.url}/stats`);
  }
}
