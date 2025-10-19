import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course.model';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-course-update',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './course-update.html',
})
export class CourseUpdateComponent implements OnInit {
  id: number = 0;
  route = inject(ActivatedRoute);
  updatedCourse: Course = { id: 0, name: '', department: '' };
  product: any;
  routes = inject(Router);
  constructor(private courseService: CourseService) {}
  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    console.log('✅ Product ID:', this.id);
  }

  updateCourse() {
    this.courseService.update(this.id, this.updatedCourse);
    this.id = 0;
    this.updatedCourse = { id: 0, name: '', department: '' };
    this.routes.navigate(['/courses']);
  }
}
