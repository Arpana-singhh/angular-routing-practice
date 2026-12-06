import { Component,  DestroyRef, inject } from '@angular/core';
// ActivatedRoute: Gives information about the currently activated route.
// Router: Provides navigation functionality and router events.
// NavigationEnd :Represents successful completion of navigation.
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-page-title',
  standalone: true,
  templateUrl: './page-title.component.html',
  styleUrl: './page-title.component.css'
})
export class PageTitleComponent {
  title = '';
  description = '';
  breadcrumb = '';
   private destroyRef = inject(DestroyRef);

  constructor(private router: Router, private activatedRoute: ActivatedRoute) {
    this.updateFromRoute();
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd),
      takeUntilDestroyed(this.destroyRef)
    )
      .subscribe(() => this.updateFromRoute());
  }

  private updateFromRoute(): void {
    let route = this.activatedRoute;
    while (route.firstChild) {
      route = route.firstChild;
    }

    const data = route.snapshot.data;
    this.title = data['title'] ?? '';
    this.description = data['description'] ?? '';
    this.breadcrumb = data['breadcrumb'] ?? '';
  }
}
