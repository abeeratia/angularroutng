import { Component } from '@angular/core';
import { CourseService } from '../../services/course.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-course-delete',
  templateUrl: './course-delete.html',
  imports: [FormsModule],
})
export class CourseDeleteComponent {
  id!: number;

  constructor(private courseService: CourseService) {}

  deleteCourse() {
    this.courseService.delete(this.id);
    this.id = 0;
  }
}
