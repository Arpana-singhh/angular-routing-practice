import { Component } from '@angular/core';
import { tasks } from '../seeding/tasks';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

type TaskStatusFilter = 'All' | 'Pending' | 'Completed';

@Component({
  selector: 'app-tasks',
  imports: [RouterLink, FormsModule],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
  readonly statusFilters: TaskStatusFilter[] = ['All', 'Pending', 'Completed'];
  selectedStatus: TaskStatusFilter = 'All';
  searchTerm = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.route.queryParamMap.subscribe(params => {
      const status = params.get('status');
      this.selectedStatus = this.isTaskStatusFilter(status) ? status : 'All';
      this.searchTerm = params.get('search') ?? '';
    });
  }

  get filteredTasks() {
    const search = this.searchTerm.trim().toLocaleLowerCase();

    return tasks.filter(task => {
      const matchesStatus = this.selectedStatus === 'All' || task.status === this.selectedStatus;
      const matchesSearch = task.title.toLocaleLowerCase().includes(search);
      return matchesStatus && matchesSearch;
    });
  }

  setStatus(status: TaskStatusFilter): void {
    this.selectedStatus = status;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { status: status === 'All' ? null : status },
      queryParamsHandling: 'merge'
    });
  }

  setSearch(search: string): void {
    this.searchTerm = search;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { search: search || null },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
  }

  private isTaskStatusFilter(status: string | null): status is TaskStatusFilter {
    return status === 'All' || status === 'Pending' || status === 'Completed';
  }
}
