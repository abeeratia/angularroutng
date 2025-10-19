import { Component, OnInit } from '@angular/core';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course.model';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-course-list',
  templateUrl: './course-list.html',
  imports: [FormsModule, RouterLink],
})
export class CourseListComponent implements OnInit {
  courses: Course[] = [];

  constructor(private courseService: CourseService) {}

  ngOnInit() {
    this.loadCourses();
  }

  loadCourses() {
    this.courses = this.courseService.getAll();
  }

  deleteCourse(id: number) {
    this.courseService.delete(id);
    this.loadCourses();
  }
}
