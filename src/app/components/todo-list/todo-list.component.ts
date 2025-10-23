import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TodoPriority, TodoPriorityLabels } from '../../models/todo-priority.enum';
import { TodoStatus, TodoStatusLabels } from '../../models/todo-status.enum';
import { Todo } from '../../models/todo.model';
import { TodoService } from '../../services/todo.service';

@Component({
    selector: 'app-todo-list',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './todo-list.component.html',
    styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent implements OnInit {
    todos: Todo[] = [];
    loading = true;
    error: string | null = null;

    TodoStatus = TodoStatus;
    TodoPriority = TodoPriority;
    TodoStatusLabels = TodoStatusLabels;
    TodoPriorityLabels = TodoPriorityLabels;

    constructor(
        private todoService: TodoService,
        private cdr: ChangeDetectorRef
    ) { }

    ngOnInit(): void {
        this.loadTodos();
    }

    loadTodos(): void {
        this.loading = true;
        this.error = null;

        this.todoService.getAllTodos().subscribe({
            next: (todos) => {
                this.todos = todos;
                this.loading = false;
            },
            error: (err) => {
                if (err.error?.message) {
                    this.error = err.error.message;
                } else if (err.error?.errorMessages && err.error.errorMessages.length > 0) {
                    this.error = err.error.errorMessages.join(', ');
                } else if (err.message) {
                    this.error = err.message;
                } else {
                    this.error = 'Failed to load todos. Please try again later.';
                }
                this.loading = false;
                console.error('Error loading todos:', err);
            }
        });
    }

    toggleTodoStatus(id: string): void {
        this.error = null;
        this.todoService.toggleTodoStatus(id).subscribe({
            next: (updatedTodo) => {
                console.log('Updated todo received:', updatedTodo);
                this.loadTodos();
            },
            error: (err) => {
                if (err.error?.message) {
                    this.error = err.error.message;
                } else if (err.error?.errorMessages && err.error.errorMessages.length > 0) {
                    this.error = err.error.errorMessages.join(', ');
                } else if (err.message) {
                    this.error = err.message;
                } else {
                    this.error = 'Failed to toggle todo status. Please check your connection and try again.';
                }
                console.error('Error toggling todo status:', err);
                window.scrollTo(0, 0);
            }
        });
    }

    getStatusClass(status: TodoStatus): string {
        switch (status) {
            case TodoStatus.Pending:
                return 'badge-pending';
            case TodoStatus.InProgress:
                return 'badge-in-progress';
            case TodoStatus.Completed:
                return 'badge-completed';
            default:
                return '';
        }
    }

    getPriorityClass(priority: TodoPriority): string {
        switch (priority) {
            case TodoPriority.Low:
                return 'badge-low';
            case TodoPriority.Medium:
                return 'badge-medium';
            case TodoPriority.High:
                return 'badge-high';
            case TodoPriority.Urgent:
                return 'badge-urgent';
            default:
                return '';
        }
    }

    formatDate(date: string | undefined): string {
        if (!date) return 'N/A';
        return new Date(date).toLocaleDateString();
    }

    getNextStatusLabel(currentStatus: TodoStatus): string {
        switch (currentStatus) {
            case TodoStatus.Pending:
                return 'Mark In Progress';
            case TodoStatus.InProgress:
                return 'Mark Completed';
            case TodoStatus.Completed:
                return 'Completed';
            default:
                return 'Toggle Status';
        }
    }
}

