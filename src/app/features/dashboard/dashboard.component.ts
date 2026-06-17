import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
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
  barData: { name: string; value: number }[] = [];
  tableUsers: TableUser[] = [];

  // ngx-charts shared options
  colorScheme: Color = {
    name: 'aem',
    selectable: true,
    group: ScaleType.Ordinal,
    domain: ['#1c6ea4', '#2e8bc0', '#0b3d59', '#5aa7d6', '#84c5e8', '#b3ddf2']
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
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        if (err.status === 401) {
          // Token rejected/expired — force re-authentication.
          this.logout();
          return;
        }
        this.errorMessage = 'Failed to load dashboard data. Please try again.';
      }
    });
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
