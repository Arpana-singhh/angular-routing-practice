import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { users } from '../seeding/users';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.css'
})
export class ProjectDetailComponent {
  userId = 0;
  projectId = 0;

  get user() {
    return users.find(candidate => candidate.id === this.userId);
  }

  get project() {
    return this.user?.projects.find(candidate => candidate.id === this.projectId);
  }

  constructor(private route: ActivatedRoute) {
    this.route.parent?.paramMap.subscribe(params => {
      this.userId = Number(params.get('userId'));
    });
    this.route.paramMap.subscribe(params => {
      this.projectId = Number(params.get('projectId'));
    });
  }
}
