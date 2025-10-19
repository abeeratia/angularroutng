import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-update',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-update.html',
})
export class StudentUpdateComponent {
  id: number = 0;
  updatedStudent: Student = { id: 0, name: '', age: 0, department: '', course: '' };

  constructor(private studentService: StudentService) {}

  updateStudent() {
    this.studentService.update(this.id, this.updatedStudent);
    this.updatedStudent = { id: 0, name: '', age: 0, department: '', course: '' };
    this.id = 0;
  }
}
