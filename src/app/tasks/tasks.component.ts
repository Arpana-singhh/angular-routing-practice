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
  currentPage = 1;
  readonly pageSize = 2;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.route.queryParamMap.subscribe(params => {
      const status = params.get('status');
      this.selectedStatus = this.isTaskStatusFilter(status) ? status : 'All';
      this.searchTerm = params.get('search') ?? '';
      this.sortOrder = params.get('sort') === 'Descending' ? 'Descending' : 'Ascending';
      const page = Number(params.get('page'));
      this.currentPage = Number.isInteger(page) && page > 0
        ? Math.min(page, this.totalPages)
        : 1;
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

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredTasks.length / this.pageSize));
  }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, index) => index + 1);
  }

  get paginatedTasks() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredTasks.slice(start, start + this.pageSize);
  }

  setStatus(status: TaskStatusFilter): void {
    this.selectedStatus = status;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { status: status === 'All' ? null : status, page: null },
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
      queryParams: { search: search || null, page: null },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
  }

  setSortOrder(order: TaskSortOrder): void {
    this.sortOrder = order;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { sort: order === 'Ascending' ? null : order, page: null },
      queryParamsHandling: 'merge'
    });
  }

  setPage(page: number): void {
    if (page < 1 || page > this.totalPages || page === this.currentPage) {
      return;
    }

    this.currentPage = page;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: page === 1 ? null : page },
      queryParamsHandling: 'merge'
    });
  }

  resetFilters(): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { status: null, search: null, sort: null, page: null },
      queryParamsHandling: 'merge'
    });
  }

  private isTaskStatusFilter(status: string | null): status is TaskStatusFilter {
    return status === 'All' || status === 'Pending' || status === 'Completed';
  }
}
