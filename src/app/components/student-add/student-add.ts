import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-add',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-add.html',
})
export class StudentAddComponent {
  newStudent: Student = { id: 0, name: '', age: 0, department: '', course: '' };

  constructor(private studentService: StudentService) {}

  addStudent() {
    this.studentService.add(this.newStudent);
    this.newStudent = { id: 0, name: '', age: 0, department: '', course: '' };
  }
}
