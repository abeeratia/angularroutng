import { Component } from '@angular/core';
import { DepartmentService } from '../../services/department.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-department-delete',
  templateUrl: './department-delete.html',
  imports: [FormsModule],
})
export class DepartmentDeleteComponent {
  id!: number;

  constructor(private departmentService: DepartmentService) {}

  deleteDepartment() {
    this.departmentService.delete(this.id);
    this.id = 0;
  }
}
