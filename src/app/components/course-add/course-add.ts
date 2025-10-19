import { Component } from '@angular/core';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-course-add',
  templateUrl: './course-add.html',
  imports: [FormsModule],
})
export class CourseAddComponent {
  newCourse: Course = { id: 0, name: '', department: '' };

  constructor(private courseService: CourseService) {}

  addCourse() {
    this.courseService.add(this.newCourse);
    this.newCourse = { id: 0, name: '', department: '' };
  }
}
