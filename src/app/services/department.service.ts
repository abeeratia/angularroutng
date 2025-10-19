import { Injectable } from '@angular/core';
import { Department } from '../models/department.model';

@Injectable({
  providedIn: 'root',
})
export class DepartmentService {
  private departments: Department[] = [
    { id: 1, name: 'Computer Science' },
    { id: 2, name: 'Information Technology' },
    { id: 3, name: 'Mathematics' },
  ];

  getAll(): Department[] {
    return this.departments;
  }

  getById(id: number): Department | undefined {
    return this.departments.find((d) => d.id === id);
  }

  add(department: Department) {
    this.departments.push(department);
  }

  update(id: number, updatedDepartment: Department) {
    const index = this.departments.findIndex((d) => d.id === id);
    if (index !== -1) {
      this.departments[index] = updatedDepartment;
    }
  }

  delete(id: number) {
    const index = this.departments.findIndex((d) => d.id === id);
    if (index !== -1) {
      this.departments.splice(index, 1);
    }
  }
}
