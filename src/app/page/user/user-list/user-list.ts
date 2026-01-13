import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UserService } from '../../../api/user.service';
import { UserRequestService } from '../../../api/user-request.service';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.css']
})
export class UserList implements OnInit {
  users: any[] = [];
  pendingRequests: any[] = [];
  loading = true;
  activeTab: 'users' | 'requests' = 'users';

  constructor(
    private router: Router,
    private userService: UserService,
    private userRequestService: UserRequestService
  ) {}

  ngOnInit() {
    this.loadUsers();
    this.loadPendingRequests();
  }

  loadUsers() {
    this.userService.getAllUsers().subscribe({
      next: (response) => {
        if (response.type === 'success') {
          this.users = response.listUser;
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar usuarios:', error);
        this.loading = false;
      }
    });
  }

  loadPendingRequests() {
    this.userRequestService.getPendingRequests().subscribe({
      next: (response) => {
        if (response.type === 'success') {
          this.pendingRequests = response.listUserRequest;
        }
      },
      error: (error) => {
        console.error('Error al cargar solicitudes:', error);
      }
    });
  }

  approveRequest(id: string) {
    if (!confirm('¿Aprobar esta solicitud y crear el usuario?')) {
      return;
    }

    this.userRequestService.approveRequest(id).subscribe({
      next: (response) => {
        if (response.type === 'success') {
          alert('Usuario aprobado y creado exitosamente');
          this.loadPendingRequests();
          this.loadUsers();
        } else {
          alert('Error al aprobar solicitud');
        }
      },
      error: (error) => {
        console.error('Error:', error);
        alert('Error al aprobar solicitud');
      }
    });
  }

  rejectRequest(id: string) {
    if (!confirm('¿Rechazar esta solicitud?')) {
      return;
    }

    this.userRequestService.rejectRequest(id).subscribe({
      next: (response) => {
        if (response.type === 'success') {
          alert('Solicitud rechazada');
          this.loadPendingRequests();
        } else {
          alert('Error al rechazar solicitud');
        }
      },
      error: (error) => {
        console.error('Error:', error);
        alert('Error al rechazar solicitud');
      }
    });
  }

  getRoleName(role: string): string {
    const roleMap: any = {
      'PROJECT_MANAGER': 'Gerente de Proyecto',
      'VIEWER': 'Visualizador'
    };
    return roleMap[role] || role;
  }

  getRoleBadge(role: string): string {
    return role === 'PROJECT_MANAGER' ? 'badge-manager' : 'badge-viewer';
  }
}
