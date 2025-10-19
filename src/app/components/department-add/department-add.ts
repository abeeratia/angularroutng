import { Component } from '@angular/core';
import { DepartmentService } from '../../services/department.service';
import { Department } from '../../models/department.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-department-add',
  templateUrl: './department-add.html',
  imports: [FormsModule],
})
export class DepartmentAddComponent {
  newDepartment: Department = { id: 0, name: '' };

  constructor(private departmentService: DepartmentService) {}

  addDepartment() {
    this.departmentService.add(this.newDepartment);
    this.newDepartment = { id: 0, name: '' };
  }
}
