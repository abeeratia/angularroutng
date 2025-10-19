import { Component } from '@angular/core';
import { DepartmentService } from '../../services/department.service';
import { Department } from '../../models/department.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-department-update',
  templateUrl: './department-update.html',
  imports: [FormsModule],
})
export class DepartmentUpdateComponent {
  id!: number;
  updatedDepartment: Department = { id: 0, name: '' };

  constructor(private departmentService: DepartmentService) {}

  updateDepartment() {
    this.departmentService.update(this.id, this.updatedDepartment);
    this.id = 0;
    this.updatedDepartment = { id: 0, name: '' };
  }
}
