import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { AuthService } from '../../api/auth.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar implements OnInit {
  userName = '';
  userRole = '';
  isLoggedIn = false;
  showNavbar = true;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.loadUserInfo();
    this.updateBodyPadding();
    
    // Escuchar cambios de ruta
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.loadUserInfo();
      this.showNavbar = this.router.url !== '/login';
      this.updateBodyPadding();
    });
  }

  loadUserInfo() {
    this.userName = localStorage.getItem('finanzapp_user') || '';
    this.userRole = localStorage.getItem('finanzapp_role') || '';
    this.isLoggedIn = !!localStorage.getItem('finanzapp_token');
  }

  updateBodyPadding() {
    const appContent = document.querySelector('.app-content') as HTMLElement;
    if (appContent) {
      if (this.showNavbar && this.isLoggedIn && this.isAdmin()) {
        appContent.style.paddingTop = '65px';
      } else {
        appContent.style.paddingTop = '0';
      }
    }
  }

  isAdmin(): boolean {
    return this.userRole === 'ADMINISTRATOR';
  }

  logout() {
    localStorage.removeItem('finanzapp_token');
    localStorage.removeItem('finanzapp_user');
    localStorage.removeItem('finanzapp_role');
    this.router.navigate(['/login']);
  }
}
