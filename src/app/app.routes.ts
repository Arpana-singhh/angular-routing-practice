import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { TasksComponent } from './tasks/tasks.component';
import { UsersComponent } from './users/users.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { TasksDetailComponent } from './tasks-detail/tasks-detail.component';
import { UserRouteComponent } from './users/user-route.component';
import { UserProjectsComponent } from './users/user-projects.component';
import { ProjectDetailComponent } from './users/project-detail.component';
import { UserOverviewComponent } from './users/user-overview.component';
import { UserPostsComponent } from './users/user-posts.component';
import { UserSettingsComponent } from './users/user-settings.component';
import { authGuard } from './auth.guard';
import { LoginComponent } from './login/login.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo :'home',
        pathMatch: 'full'
    },
    {
        path: 'dashboard',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'tasks-list',
        redirectTo: 'tasks',
        pathMatch: 'full'
    },
    {
        path: 'profile',
        redirectTo: 'users/10',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: LoginComponent,
        data: { title: 'Log in', description: 'Log in to access protected pages.', breadcrumb: 'Log in' }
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
        path: 'users/:userId',
        component: UserRouteComponent,
        canActivate: [authGuard],
        canActivateChild: [authGuard],
        data: { title: 'User Profile', description: 'Manage and explore this user profile.', breadcrumb: 'User Profile' },
        children: [
            {
                path: '',
                pathMatch: 'full',
                redirectTo: 'overview'
            },
            {
                path: 'overview',
                component: UserOverviewComponent,
                data: { title: 'User Overview', description: 'Overview of this user profile.', breadcrumb: 'Users / Overview' }
            },
            {
                path: 'posts',
                component: UserPostsComponent,
                data: { title: 'User Posts', description: 'Posts created by this user.', breadcrumb: 'Users / Posts' }
            },
            {
                path: 'projects/:projectId',
                component: ProjectDetailComponent,
                data: { title: 'Project Details', description: 'View the selected project and its owner.', breadcrumb: 'Users / Projects / Details' }
            },
            {
                path: 'projects',
                component: UserProjectsComponent,
                data: { title: 'User Projects', description: 'Browse projects for this user.', breadcrumb: 'Users / Projects' }
            },
            {
                path: 'settings',
                component: UserSettingsComponent,
                data: { title: 'User Settings', description: 'Settings for this user profile.', breadcrumb: 'Users / Settings' }
            }
        ]
    },
    {
        path: "**",
        component:NotFoundComponent,
        data: { title: 'Page Not Found', description: 'The requested page could not be found.', breadcrumb: 'Not Found' }
    }


];
