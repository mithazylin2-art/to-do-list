import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { TasksComponent } from './tasks/tasks.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },       // Home page (default)
  { path: 'tasks', component: TasksComponent }  // Task page
];