import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Manager {
  userName: string;
  role: string;
}

export interface ManagerListResponse {
  type: string;
  listUser: Manager[];
  listMessage: string[];
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private url = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) {}

  getManagers(): Observable<ManagerListResponse> {
    return this.http.get<ManagerListResponse>(`${this.url}/managers`);
  }

  getAllUsers(): Observable<ManagerListResponse> {
    return this.http.get<ManagerListResponse>(this.url);
  }
}
