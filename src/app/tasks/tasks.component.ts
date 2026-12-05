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

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.route.queryParamMap.subscribe(params => {
      const status = params.get('status');
      this.selectedStatus = this.isTaskStatusFilter(status) ? status : 'All';
    });
  }

  get filteredTasks() {
    return this.selectedStatus === 'All'
      ? tasks
      : tasks.filter(task => task.status === this.selectedStatus);
  }

  setStatus(status: TaskStatusFilter): void {
    this.selectedStatus = status;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { status: status === 'All' ? null : status },
      queryParamsHandling: 'merge'
    });
  }

  private isTaskStatusFilter(status: string | null): status is TaskStatusFilter {
    return status === 'All' || status === 'Pending' || status === 'Completed';
  }
}
