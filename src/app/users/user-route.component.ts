import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { users } from '../seeding/users';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-user-route',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './user-route.component.html',
  styleUrl: './user-route.component.css'
})
export class UserRouteComponent {
  user: typeof users[number] | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
  ) {
    this.route.paramMap.subscribe(params => {
      const userId = Number(params.get('userId'));
      this.user = users.find(candidate => candidate.id === userId);
    });
  }

  logout(): void {
    this.authService.logout();
    void this.router.navigateByUrl('/login');
  }
}
