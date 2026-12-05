import { Component } from '@angular/core';
import { tasks } from '../seeding/tasks';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

type TaskStatusFilter = 'All' | 'Pending' | 'Completed';
type TaskSortOrder = 'Ascending' | 'Descending';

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
  sortOrder: TaskSortOrder = 'Ascending';

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.route.queryParamMap.subscribe(params => {
      const status = params.get('status');
      this.selectedStatus = this.isTaskStatusFilter(status) ? status : 'All';
      this.searchTerm = params.get('search') ?? '';
      this.sortOrder = params.get('sort') === 'Descending' ? 'Descending' : 'Ascending';
    });
  }

  get filteredTasks() {
    const search = this.searchTerm.trim().toLocaleLowerCase();

    return tasks.filter(task => {
      const matchesStatus = this.selectedStatus === 'All' || task.status === this.selectedStatus;
      const matchesSearch = task.title.toLocaleLowerCase().includes(search);
      return matchesStatus && matchesSearch;
    }).sort((first, second) => {
      const comparison = first.title.localeCompare(second.title);
      return this.sortOrder === 'Ascending' ? comparison : -comparison;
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

// Updates the search term and synchronizes it with the URL query parameter.
// - relativeTo: Navigates relative to the current route.
// - queryParams: Sets the search parameter; removes it if the search value is empty.
// - queryParamsHandling: 'merge' preserves existing query parameters.
// - replaceUrl: Replaces the current browser history entry instead of creating a new one.
  setSearch(search: string): void {
    this.searchTerm = search;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { search: search || null },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
  }

  setSortOrder(order: TaskSortOrder): void {
    this.sortOrder = order;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { sort: order === 'Ascending' ? null : order },
      queryParamsHandling: 'merge'
    });
  }

  private isTaskStatusFilter(status: string | null): status is TaskStatusFilter {
    return status === 'All' || status === 'Pending' || status === 'Completed';
  }
}
