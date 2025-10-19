import { Component, signal } from '@angular/core';
// import { StudentListComponent } from "./components/student-list/student-list";
// import { StudentAddComponent } from './components/student-add/student-add';
// import { StudentUpdateComponent } from "./components/student-update/student-update";
// import { CourseAddComponent } from "./components/course-add/course-add";
// import { CourseListComponent } from "./components/course-list/course-list";
// import { CourseUpdateComponent } from "./components/course-update/course-update";
// import { CourseDeleteComponent } from "./components/course-delete/course-delete";
// import { DepartmentAddComponent } from "./components/department-add/department-add";
// import { DepartmentListComponent } from "./components/department-list/department-list";
// import { DepartmentUpdateComponent } from "./components/department-update/department-update";
// import { DepartmentDeleteComponent } from "./components/department-delete/department-delete";
// import { StudentDeleteComponent } from "./components/student-delete/student-delete";
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [
    RouterLink,
    /*  StudentListComponent,
     StudentAddComponent,
     StudentUpdateComponent,
     CourseAddComponent,
     CourseListComponent,
     CourseUpdateComponent,
     CourseDeleteComponent,
     DepartmentAddComponent,
     DepartmentListComponent,
     DepartmentUpdateComponent,
     DepartmentDeleteComponent,
     StudentDeleteComponent, */
    RouterOutlet,
    RouterLinkActive
],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('my-angular-app');
}
