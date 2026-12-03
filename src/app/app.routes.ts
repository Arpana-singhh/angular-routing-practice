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
        component: HomeComponent
    },
    {
        path: 'about',
        component: AboutComponent
    },
    {
        path: 'tasks',
        component: TasksComponent
    },
    {
        path: 'tasks/:id',
        component:TasksDetailComponent
    },
    {
        path: 'users',
        component: UsersComponent
    },
    {
        path: 'users',
        component: UsersComponent
    },
    {
        path: "**",
        component:NotFoundComponent
    }


];
