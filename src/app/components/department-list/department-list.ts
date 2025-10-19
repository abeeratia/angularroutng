import { Component, OnInit } from '@angular/core';
import { DepartmentService } from '../../services/department.service';
import { Department } from '../../models/department.model';

@Component({
  selector: 'app-department-list',
  templateUrl: './department-list.html',
})
export class DepartmentListComponent implements OnInit {
  departments: Department[] = [];

  constructor(private departmentService: DepartmentService) {}

  ngOnInit() {
    this.loadDepartments();
  }

  loadDepartments() {
    this.departments = this.departmentService.getAll();
  }

  deleteDepartment(id: number) {
    this.departmentService.delete(id);
    this.loadDepartments();
  }
}
