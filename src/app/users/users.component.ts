import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { users } from '../seeding/users';

@Component({
  selector: 'app-users',
  imports: [RouterLink],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {
  readonly users = users;
}
