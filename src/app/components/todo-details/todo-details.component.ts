import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TodoPriority, TodoPriorityLabels } from '../../models/todo-priority.enum';
import { TodoStatus, TodoStatusLabels } from '../../models/todo-status.enum';
import { Todo } from '../../models/todo.model';
import { TodoService } from '../../services/todo.service';

@Component({
    selector: 'app-todo-details',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './todo-details.component.html',
    styleUrls: ['./todo-details.component.css']
})
export class TodoDetailsComponent implements OnInit {
    todo: Todo | null = null;
    loading = true;
    error: string | null = null;

    TodoStatus = TodoStatus;
    TodoPriority = TodoPriority;
    TodoStatusLabels = TodoStatusLabels;
    TodoPriorityLabels = TodoPriorityLabels;

    constructor(
        private todoService: TodoService,
        private route: ActivatedRoute,
        private router: Router
    ) { }

    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.loadTodo(id);
        }
    }

    loadTodo(id: string): void {
        this.loading = true;
        this.error = null;

        this.todoService.getTodoById(id).subscribe({
            next: (todo) => {
                this.todo = todo;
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
                    this.error = 'Failed to load todo. Please try again.';
                }
                this.loading = false;
                console.error('Error loading todo:', err);
            }
        });
    }

    toggleTodoStatus(): void {
        if (!this.todo) return;

        this.error = null;
        this.todoService.toggleTodoStatus(this.todo.id).subscribe({
            next: (updatedTodo) => {
                this.todo = updatedTodo;
                this.error = null;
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
        return new Date(date).toLocaleString();
    }

    formatDateOnly(date: string | undefined): string {
        if (!date) return 'N/A';
        return new Date(date).toLocaleDateString();
    }

    goBack(): void {
        this.router.navigate(['/todos']);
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

