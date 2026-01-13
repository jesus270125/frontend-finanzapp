import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface UserRequest {
  idUserRequest: string;
  userName: string;
  requestedRole: string;
  status: string;
  createdAt: string;
}

export interface UserRequestListResponse {
  type: string;
  listUserRequest: UserRequest[];
  listMessage: string[];
}

export interface UserRequestResponse {
  type: string;
  userRequest: UserRequest;
  listMessage: string[];
}

@Injectable({
  providedIn: 'root'
})
export class UserRequestService {
  private url = `${environment.apiUrl}/user-requests`;

  constructor(private http: HttpClient) {}

  getPendingRequests(): Observable<UserRequestListResponse> {
    return this.http.get<UserRequestListResponse>(`${this.url}/pending`);
  }

  approveRequest(id: string): Observable<UserRequestResponse> {
    return this.http.patch<UserRequestResponse>(`${this.url}/${id}/approve`, {});
  }

  rejectRequest(id: string): Observable<UserRequestResponse> {
    return this.http.delete<UserRequestResponse>(`${this.url}/${id}/reject`);
  }
}
