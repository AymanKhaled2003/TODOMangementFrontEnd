import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { ApiResponse, CreateTodoDto, Todo, UpdateTodoDto } from '../models/todo.model';

@Injectable({
    providedIn: 'root'
})
export class TodoService {
    private apiUrl = environment.apiUrl;

    constructor(private http: HttpClient) { }

    getAllTodos(): Observable<Todo[]> {
        return this.http.get<ApiResponse<Todo[]>>(`${this.apiUrl}/GetTodo`)
            .pipe(
                map(response => response.data)
            );
    }

    getTodoById(id: string): Observable<Todo> {
        return this.http.get<ApiResponse<Todo>>(`${this.apiUrl}/GetTodoById?Id=${id}`)
            .pipe(
                map(response => response.data)
            );
    }

    createTodo(todo: CreateTodoDto): Observable<Todo> {
        return this.http.post<ApiResponse<Todo>>(`${this.apiUrl}/AddTodo`, todo)
            .pipe(
                map(response => response.data)
            );
    }

    updateTodo(id: string, todo: UpdateTodoDto): Observable<Todo> {
        const payload = { ...todo, id };
        return this.http.put<ApiResponse<Todo>>(`${this.apiUrl}/EditTodo`, payload)
            .pipe(
                map(response => response.data)
            );
    }

    toggleTodoStatus(id: string): Observable<Todo> {
        return this.http.put<ApiResponse<Todo>>(`${this.apiUrl}/ToggleTodo`, { id })
            .pipe(
                map(response => response.data)
            );
    }
}
