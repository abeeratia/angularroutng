import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-delete',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-delete.html',
})
export class StudentDeleteComponent {
  id: number = 0;

  constructor(private studentService: StudentService) {}

  deleteStudent() {
    this.studentService.delete(this.id);
    this.id = 0;
  }
}
