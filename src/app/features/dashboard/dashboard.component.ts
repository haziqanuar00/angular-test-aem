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
  barData: { name: string; value: number }[] = [
    { name: 'A', value: 55 },
    { name: 'B', value: 90 },
    { name: 'C', value: 80 },
    { name: 'D', value: 45 },
    { name: 'E', value: 70 },
    { name: 'F', value: 25 },
    { name: 'G', value: 90 }
  ];
  tableUsers: TableUser[] = [
    { firstName: 'Mark', lastName: 'Otto', username: '@mdo' },
    { firstName: 'Jacob', lastName: 'Throton', username: '@fat' },
    { firstName: 'Larry', lastName: 'theBird', username: '@twitter' }
  ];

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
        // barData and tableUsers use the fixed values defined above per the design spec.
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
