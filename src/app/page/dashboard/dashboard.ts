import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DashboardService, DashboardStats } from '../../api/dashboard.service';
import { AuthService } from '../../api/auth.service';
import { Chart, ChartConfiguration, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit, AfterViewInit {
  stats: DashboardStats | null = null;
  loading: boolean = false;
  userName: string = '';
  userRole: string = '';
  
  // Gráficos
  monthlyChart: Chart | null = null;
  categoryChart: Chart | null = null;
  projectChart: Chart | null = null;

  constructor(
    private dashboardService: DashboardService,
    private authService: AuthService,
    private router: Router
  ) {
    this.userName = this.authService.getUserName() || '';
    this.userRole = this.authService.getRole() || '';
  }

  ngOnInit(): void {
    this.loadStatistics();
  }
  
  ngAfterViewInit(): void {
    // Los gráficos se crearán después de cargar los datos
  }

  loadStatistics(): void {
    this.loading = true;
    this.dashboardService.getStatistics().subscribe({
      next: (response: any) => {
        if (response.type === 'success') {
          this.stats = response.stats;
          setTimeout(() => this.createCharts(), 100);
        }
        this.loading = false;
      },
      error: (error: any) => {
        this.loading = false;
      }
    });
  }
  
  createCharts(): void {
    if (!this.stats) return;
    
    this.createMonthlyTrendChart();
    this.createCategoryDistributionChart();
    this.createProjectComparisonChart();
  }
  
  createMonthlyTrendChart(): void {
    const canvas = document.getElementById('monthlyChart') as HTMLCanvasElement;
    if (!canvas || !this.stats?.monthlyTrends) return;
    
    if (this.monthlyChart) {
      this.monthlyChart.destroy();
    }
    
    const labels = this.stats.monthlyTrends.map(m => {
      const [year, month] = m.month.split('-');
      const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
      return `${months[parseInt(month) - 1]} ${year}`;
    });
    
    const config: ChartConfiguration = {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Gastos Mensuales',
          data: this.stats.monthlyTrends.map(m => m.totalSpent),
          borderColor: '#4F6F52',
          backgroundColor: 'rgba(79, 111, 82, 0.1)',
          tension: 0.4,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          title: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(value) {
                return 'S/ ' + value.toLocaleString();
              }
            }
          }
        }
      }
    };
    
    this.monthlyChart = new Chart(canvas, config);
  }
  
  createCategoryDistributionChart(): void {
    const canvas = document.getElementById('categoryChart') as HTMLCanvasElement;
    if (!canvas || !this.stats?.categoryDistribution) return;
    
    if (this.categoryChart) {
      this.categoryChart.destroy();
    }
    
    const colors = [
      '#4F6F52', '#2d5a2d', '#d4a800', '#d32f2f', '#2b2b2b',
      '#6b8e6b', '#8fbc8f', '#ffd700', '#ff6b6b', '#696969'
    ];
    
    const config: ChartConfiguration = {
      type: 'doughnut',
      data: {
        labels: this.stats.categoryDistribution.map(c => c.categoryName),
        datasets: [{
          data: this.stats.categoryDistribution.map(c => c.amount),
          backgroundColor: colors,
          borderWidth: 2,
          borderColor: '#fff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'right',
            labels: {
              padding: 15,
              font: { size: 12 }
            }
          }
        }
      }
    };
    
    this.categoryChart = new Chart(canvas, config);
  }
  
  createProjectComparisonChart(): void {
    const canvas = document.getElementById('projectChart') as HTMLCanvasElement;
    if (!canvas || !this.stats?.projectComparisons) return;
    
    if (this.projectChart) {
      this.projectChart.destroy();
    }
    
    const config: ChartConfiguration = {
      type: 'bar',
      data: {
        labels: this.stats.projectComparisons.map(p => p.projectName),
        datasets: [
          {
            label: 'Presupuesto',
            data: this.stats.projectComparisons.map(p => p.budget),
            backgroundColor: '#e8f4e8',
            borderColor: '#4F6F52',
            borderWidth: 2
          },
          {
            label: 'Gastado',
            data: this.stats.projectComparisons.map(p => p.spent),
            backgroundColor: this.stats.projectComparisons.map(p => {
              if (p.status === 'GREEN') return 'rgba(79, 111, 82, 0.8)';
              if (p.status === 'YELLOW') return 'rgba(212, 168, 0, 0.8)';
              return 'rgba(211, 47, 47, 0.8)';
            }),
            borderWidth: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: true, position: 'top' }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(value) {
                return 'S/ ' + value.toLocaleString();
              }
            }
          }
        }
      }
    };
    
    this.projectChart = new Chart(canvas, config);
  }

  navigateToProjects(): void {
    this.router.navigate(['/projects']);
  }

  navigateToExpenses(): void {
    this.router.navigate(['/expenses/new']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  getStatusClass(status: string): string {
    return `status-${status.toLowerCase()}`;
  }

  getStatusText(status: string): string {
    const texts: any = {
      'GREEN': 'Saludable',
      'YELLOW': 'Precaución',
      'RED': 'Crítico'
    };
    return texts[status] || status;
  }
}
