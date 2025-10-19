import { Injectable } from '@angular/core';
import { Course } from '../models/course.model';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  private courses: Course[] = [
    { id: 1, name: 'Web Development', department: 'IT' },
    { id: 2, name: 'AI', department: 'CS' },
    { id: 3, name: 'Statistics', department: 'Math' },
  ];

  getAll(): Course[] {
    return this.courses;
  }

  add(course: Course) {
    this.courses.push(course);
  }

  update(id: number, updatedCourse: Course) {
    const index = this.courses.findIndex((c) => c.id === id);
    if (index !== -1) {
      this.courses[index] = { ...updatedCourse, id };
    } else {
      console.warn('Course not found');
    }
  }

  delete(id: number) {
    const index = this.courses.findIndex((c) => c.id === id);
    if (index !== -1) {
      this.courses.splice(index, 1);
    }
  }
}
