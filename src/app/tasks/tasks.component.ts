import { Component } from '@angular/core';
import { tasks } from '../seeding/tasks';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tasks',
  imports: [RouterLink],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
  tasks = tasks;
}
