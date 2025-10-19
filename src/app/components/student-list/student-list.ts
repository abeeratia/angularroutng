import { Component } from '@angular/core';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-list',
  standalone: true,
  templateUrl: './student-list.html',
  imports: [FormsModule],
})
export class StudentListComponent {
  students: Student[] = [];

  constructor(private studentService: StudentService) {
    this.students = this.studentService.getAll();
  }
}
