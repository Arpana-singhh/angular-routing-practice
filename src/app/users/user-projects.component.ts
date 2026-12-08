import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { users } from '../seeding/users';

@Component({
  selector: 'app-user-projects',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './user-projects.component.html',
  styleUrl: './user-projects.component.css'
})
export class UserProjectsComponent {
  user: typeof users[number] | undefined;

  constructor(private route: ActivatedRoute) {
    this.route.parent?.paramMap.subscribe(params => {
      const userId = Number(params.get('userId'));
      this.user = users.find(candidate => candidate.id === userId);
    });
  }
}


