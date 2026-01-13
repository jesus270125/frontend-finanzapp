import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Project {
  idProject: string;
  name: string;
  clientName: string;
  visible: boolean;
  totalBudget: number;
  totalSpent: number;
  status: 'GREEN' | 'YELLOW' | 'RED';
  availableBudget: number;
  usagePercentage: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectRequest {
  name: string;
  clientName: string;
  totalBudget: number;
}

export interface ProjectResponse {
  type: string;
  project: Project;
  listMessage: string[];
}

export interface ProjectListResponse {
  type: string;
  listProject: Project[];
  listMessage: string[];
}

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private url = `${environment.apiUrl}/projects`;

  constructor(private http: HttpClient) {}

  getAllProjects(search?: string, status?: string): Observable<ProjectListResponse> {
    let url = this.url;
    const params = [];
    
    if (search) {
      params.push(`search=${encodeURIComponent(search)}`);
    }
    if (status) {
      params.push(`status=${status}`);
    }
    
    if (params.length > 0) {
      url += '?' + params.join('&');
    }
    
    return this.http.get<ProjectListResponse>(url);
  }

  getProjectById(id: string): Observable<ProjectResponse> {
    return this.http.get<ProjectResponse>(`${this.url}/${id}`);
  }

  createProject(request: ProjectRequest): Observable<ProjectResponse> {
    return this.http.post<ProjectResponse>(this.url, request);
  }

  deleteProject(id: string): Observable<ProjectResponse> {
    return this.http.delete<ProjectResponse>(`${this.url}/${id}`);
  }

  updateVisibility(id: string, visible: boolean): Observable<ProjectResponse> {
    return this.http.patch<ProjectResponse>(`${this.url}/${id}/visibility`, { visible });
  }

  exportProjectToExcel(id: string): Observable<Blob> {
    return this.http.get(`${this.url}/${id}/export/excel`, { 
      responseType: 'blob' 
    });
  }

  exportAllExpensesToExcel(): Observable<Blob> {
    return this.http.get('http://localhost:8080/expenses/export/excel', { 
      responseType: 'blob' 
    });
  }
}
