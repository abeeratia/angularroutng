import { Routes } from '@angular/router';
import { CourseListComponent } from './components/course-list/course-list';
import { CourseUpdateComponent } from './components/course-update/course-update';
import { CourseAddComponent } from './components/course-add/course-add';

export const routes: Routes = [
  { path: '', component: CourseListComponent },
  { path: 'addcourse', component: CourseAddComponent },
  { path: 'updatecourse/:id', component: CourseUpdateComponent },
  { path: '**', redirectTo: '/' },
];
