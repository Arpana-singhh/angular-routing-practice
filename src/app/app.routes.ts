import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { TasksComponent } from './tasks/tasks.component';
import { UsersComponent } from './users/users.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { TasksDetailComponent } from './tasks-detail/tasks-detail.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo :'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: HomeComponent,
        data: { title: 'Home', description: 'Welcome to the task routing practice app.', breadcrumb: 'Home' }
    },
    {
        path: 'about',
        component: AboutComponent,
        data: { title: 'About', description: 'Learn more about this application.', breadcrumb: 'About' }
    },
    {
        path: 'tasks',
        component: TasksComponent,
        data: {
            title: 'My Tasks',
            description: 'Browse, search, sort, and filter your tasks.',
            breadcrumb: 'Tasks'
        }
    },
    {
        path: 'tasks/:id',
        component:TasksDetailComponent,
        data: { title: 'Task Details', description: 'View details for the selected task.', breadcrumb: 'Task Details' }
    },
    {
        path: 'users',
        component: UsersComponent,
        data: { title: 'Users', description: 'Browse users.', breadcrumb: 'Users' }
    },
    {
        path: "**",
        component:NotFoundComponent,
        data: { title: 'Page Not Found', description: 'The requested page could not be found.', breadcrumb: 'Not Found' }
    }


];
