import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { DashboardService } from '../../core/services/dashboard.service';
import { Color, LegendPosition, ScaleType } from '@swimlane/ngx-charts';
import { ChartItem, TableUser } from '../../core/models/dashboard.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  loading = true;
  errorMessage = '';

  donutData: ChartItem[] = [];
  barData: ChartItem[] = [];
  tableUsers: TableUser[] = [];

  // ngx-charts shared options
  colorScheme: Color = {
    name: 'aem',
    selectable: true,
    group: ScaleType.Ordinal,
    domain: ['#9e9e9e', '#bdbdbd', '#8a8a8a', '#cfcfcf', '#a8a8a8', '#b8b8b8']
  };

  legendBelow = LegendPosition.Below;

  constructor(
    private dashboard: DashboardService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.dashboard.getDashboard().subscribe({
      next: (data) => {
        this.donutData = data.chartDonut ?? [];
        this.barData = data.chartBar ?? [];
        this.tableUsers = data.tableUsers ?? [];
        this.loading = false;
      },
      error: () => {
        // 401s are handled globally by AuthInterceptor (logout + redirect).
        this.loading = false;
        this.errorMessage = 'Failed to load dashboard data. Please try again.';
      }
    });
  }

  logout(): void {
    this.auth.logout().subscribe(() => this.router.navigate(['/login']));
  }
}
