import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TodoPriority, TodoPriorityLabels } from '../../models/todo-priority.enum';
import { CreateTodoDto } from '../../models/todo.model';
import { TodoService } from '../../services/todo.service';

@Component({
    selector: 'app-todo-create',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule],
    templateUrl: './todo-create.component.html',
    styleUrls: ['./todo-create.component.css']
})
export class TodoCreateComponent {
    todo: CreateTodoDto = {
        title: '',
        description: '',
        priority: TodoPriority.Medium,
        dueDate: undefined
    };

    submitted = false;
    loading = false;
    error: string | null = null;

    TodoPriority = TodoPriority;
    TodoPriorityLabels = TodoPriorityLabels;

    priorityOptions = Object.keys(TodoPriority).filter(key => !isNaN(Number(key))).map(key => Number(key));

    constructor(
        private todoService: TodoService,
        private router: Router
    ) { }

    onSubmit(): void {
        this.submitted = true;

        if (!this.isValid()) {
            return;
        }

        this.loading = true;
        this.error = null;

        const todoData: CreateTodoDto = {
            title: this.todo.title.trim(),
            description: this.todo.description?.trim() || undefined,
            priority: this.todo.priority,
            dueDate: this.todo.dueDate || undefined
        };

        this.todoService.createTodo(todoData).subscribe({
            next: () => {
                this.router.navigate(['/todos']);
            },
            error: (err) => {
                if (err.error?.message) {
                    this.error = err.error.message;
                } else if (err.error?.errorMessages && err.error.errorMessages.length > 0) {
                    this.error = err.error.errorMessages.join(', ');
                } else if (err.message) {
                    this.error = err.message;
                } else {
                    this.error = 'Failed to create todo. Please check your input and try again.';
                }
                this.loading = false;
                console.error('Error creating todo:', err);
                window.scrollTo(0, 0);
            }
        });
    }

    isValid(): boolean {
        return this.todo.title.trim().length > 0 && this.todo.title.trim().length <= 100;
    }

    cancel(): void {
        this.router.navigate(['/todos']);
    }
}

