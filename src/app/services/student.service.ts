import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { CreateStudentDto, Student } from '../models/student.model';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private readonly baseUrl = `${environment.apiUrl}/Students`;
  private readonly storageKey = 'student-directory-offline-data';
  private readonly requestTimeoutMs = 10_000;

  constructor(private http: HttpClient) {}

  getAllStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.baseUrl).pipe(
      timeout(this.requestTimeoutMs),
      catchError(() => of(this.getStoredStudents()))
    );
  }

  getStudentById(id: number): Observable<Student> {
    return this.http.get<Student>(`${this.baseUrl}/${id}`).pipe(
      timeout(this.requestTimeoutMs),
      catchError(() => {
        const student = this.getStoredStudents().find((item) => item.id === id);
        return student ? of(student) : throwError(() => new Error('Student not found.'));
      })
    );
  }

  addStudent(student: CreateStudentDto): Observable<Student> {
    return this.http.post<Student>(this.baseUrl, student).pipe(
      timeout(this.requestTimeoutMs),
      catchError(() => {
        const students = this.getStoredStudents();
        const createdStudent: Student = {
          ...student,
          id: Math.max(0, ...students.map((item) => item.id)) + 1
        };
        this.saveStudents([...students, createdStudent]);
        return of(createdStudent);
      })
    );
  }

  updateStudent(id: number, student: Student): Observable<Student> {
    return this.http.put<Student>(`${this.baseUrl}/${id}`, student).pipe(
      timeout(this.requestTimeoutMs),
      catchError(() => {
        const students = this.getStoredStudents();
        const updatedStudent = { ...student, id };
        const exists = students.some((item) => item.id === id);
        this.saveStudents(exists
          ? students.map((item) => item.id === id ? updatedStudent : item)
          : [...students, updatedStudent]);
        return of(updatedStudent);
      })
    );
  }

  deleteStudent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      timeout(this.requestTimeoutMs),
      catchError(() => {
        this.saveStudents(this.getStoredStudents().filter((item) => item.id !== id));
        return of(void 0);
      })
    );
  }

  searchById(id: number): Observable<Student[]> {
    return this.search(new HttpParams().set('id', id));
  }

  searchByName(name: string): Observable<Student[]> {
    return this.search(new HttpParams().set('name', name));
  }

  private search(params: HttpParams): Observable<Student[]> {
    return this.http
      .get<Student[]>(`${this.baseUrl}/search`, { params })
      .pipe(
        timeout(this.requestTimeoutMs),
        catchError(() => of(this.searchStoredStudents(params)))
      );
  }

  private getStoredStudents(): Student[] {
    try {
      const stored = localStorage.getItem(this.storageKey);
      const students: unknown = stored ? JSON.parse(stored) : [];
      return Array.isArray(students) ? students as Student[] : [];
    } catch {
      return [];
    }
  }

  private saveStudents(students: Student[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(students));
  }

  private searchStoredStudents(params: HttpParams): Student[] {
    const students = this.getStoredStudents();
    const id = params.get('id');
    if (id) return students.filter((student) => student.id === Number(id));

    const name = params.get('name')?.toLowerCase() ?? '';
    return students.filter((student) =>
      student.name.toLowerCase().includes(name) ||
      student.course.toLowerCase().includes(name)
    );
  }
}
