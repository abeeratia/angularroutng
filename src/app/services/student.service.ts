import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private students: Student[] = [
    { id: 1, name: 'Ahmed', age: 21, department: 'IT', course: 'Web Development' },
    { id: 2, name: 'Mona', age: 22, department: 'CS', course: 'AI' },
    { id: 3, name: 'Ali', age: 20, department: 'Math', course: 'Statistics' },
  ];

  getAll(): Student[] {
    return this.students;
  }

  getById(id: number): Student | undefined {
    return this.students.find((s) => s.id === id);
  }

  add(student: Student) {
    this.students.push(student);
  }

  update(id: number, updatedStudent: Student) {
    const index = this.students.findIndex((s) => s.id === id);
    if (index !== -1) {
      this.students[index] = { ...updatedStudent, id };
    } else {
      console.warn('Student not found');
    }
  }

  delete(id: number) {
    const index = this.students.findIndex((s) => s.id === id);
    if (index !== -1) {
      this.students.splice(index, 1);
    }
  }
}
