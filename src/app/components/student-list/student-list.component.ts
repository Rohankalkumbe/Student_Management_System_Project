import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './student-list.component.html'
})
export class StudentListComponent implements OnInit {
  allStudents: Student[] = [];
  students: Student[] = [];
  searchQuery = '';
  isLoading = true;
  isSearching = false;
  errorMessage = '';
  noSearchResults = false;

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.noSearchResults = false;

    this.studentService.getAllStudents().subscribe({
      next: (students) => {
        this.allStudents = students;
        this.students = students;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Cannot connect to the student API.';
        this.isLoading = false;
      }
    });
  }

  onSearch(): void {
    const query = this.searchQuery.trim();
    if (!query) {
      this.students = this.allStudents;
      this.noSearchResults = false;
      return;
    }

    this.isSearching = true;
    const request = /^\d+$/.test(query)
      ? this.studentService.searchById(Number(query))
      : this.studentService.searchByName(query);

    request.subscribe({
      next: (students) => {
        this.handleSearchResult(students, query);
        this.isSearching = false;
      },
      error: () => {
        this.localSearch(query);
        this.isSearching = false;
      }
    });
  }

  onClear(): void {
    this.searchQuery = '';
    this.students = this.allStudents;
    this.noSearchResults = false;
  }

  deleteStudent(id: number, name: string): void {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return;

    this.studentService.deleteStudent(id).subscribe({
      next: () => {
        this.allStudents = this.allStudents.filter((student) => student.id !== id);
        this.students = this.students.filter((student) => student.id !== id);
      },
      error: () => alert('Failed to delete student.')
    });
  }

  getAvatarColor(name: string): string {
    const colors = ['bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-rose-500', 'bg-amber-500', 'bg-teal-500', 'bg-indigo-500', 'bg-pink-500'];
    return colors[name.charCodeAt(0) % colors.length];
  }

  private handleSearchResult(students: Student[], query: string): void {
    if (students.length) {
      this.students = students;
      this.noSearchResults = false;
      return;
    }
    this.localSearch(query);
  }

  private localSearch(query: string): void {
    const value = query.toLowerCase();
    this.students = this.allStudents.filter((student) =>
      student.name.toLowerCase().includes(value) ||
      student.id.toString() === value ||
      student.course.toLowerCase().includes(value) ||
      student.phone.includes(value)
    );
    this.noSearchResults = this.students.length === 0;
  }
}
