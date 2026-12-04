import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { tasks } from '../seeding/tasks';

@Component({
  selector: 'app-tasks-detail',
  imports: [RouterLink],
  templateUrl: './tasks-detail.component.html',
  styleUrl: './tasks-detail.component.css'
})
export class TasksDetailComponent {

  task: (typeof tasks)[number] | undefined;
  
  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {
      this.route.paramMap.subscribe(params => {
        const id = Number(params.get('id'));
        this.task = tasks.find(task => task.id === id);
      });
    }

   nextTask() {
    if (this.task && this.hasNextTask) {
      this.router.navigate(['/tasks', this.task.id + 1]);
    }
  }

    get hasNextTask(): boolean {
      return !!this.task && tasks.some(task => task.id === this.task!.id + 1);
    }
}


