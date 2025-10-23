import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TodoPriority, TodoPriorityLabels } from '../../models/todo-priority.enum';
import { TodoStatus, TodoStatusLabels } from '../../models/todo-status.enum';
import { Todo, UpdateTodoDto } from '../../models/todo.model';
import { TodoService } from '../../services/todo.service';

@Component({
    selector: 'app-todo-edit',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule],
    templateUrl: './todo-edit.component.html',
    styleUrls: ['./todo-edit.component.css']
})
export class TodoEditComponent implements OnInit {
    todoId: string = '';
    todo: UpdateTodoDto = {
        title: '',
        description: '',
        status: TodoStatus.Pending,
        priority: TodoPriority.Medium,
        dueDate: undefined
    };

    submitted = false;
    loading = true;
    saving = false;
    error: string | null = null;

    TodoStatus = TodoStatus;
    TodoPriority = TodoPriority;
    TodoStatusLabels = TodoStatusLabels;
    TodoPriorityLabels = TodoPriorityLabels;

    statusOptions = Object.keys(TodoStatus).filter(key => !isNaN(Number(key))).map(key => Number(key));
    priorityOptions = Object.keys(TodoPriority).filter(key => !isNaN(Number(key))).map(key => Number(key));

    constructor(
        private todoService: TodoService,
        private route: ActivatedRoute,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.todoId = this.route.snapshot.paramMap.get('id') || '';
        if (this.todoId) {
            this.loadTodo();
        }
    }

    loadTodo(): void {
        this.loading = true;
        this.error = null;

        this.todoService.getTodoById(this.todoId).subscribe({
            next: (todo: Todo) => {
                this.todo = {
                    id: todo.id,
                    title: todo.title,
                    description: todo.description,
                    status: todo.status,
                    priority: todo.priority,
                    dueDate: todo.dueDate ? this.formatDateForInput(todo.dueDate) : undefined
                };
                this.loading = false;
            },
            error: (err) => {
                this.error = 'Failed to load todo. Please try again.';
                this.loading = false;
                console.error('Error loading todo:', err);
            }
        });
    }

    onSubmit(): void {
        this.submitted = true;

        if (!this.isValid()) {
            return;
        }

        this.saving = true;
        this.error = null;

        const todoData: UpdateTodoDto = {
            id: this.todoId,
            title: this.todo.title.trim(),
            description: this.todo.description?.trim() || undefined,
            status: this.todo.status,
            priority: this.todo.priority,
            dueDate: this.todo.dueDate || undefined
        };

        this.todoService.updateTodo(this.todoId, todoData).subscribe({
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
                    this.error = 'Failed to update todo. Please check your input and try again.';
                }
                this.saving = false;
                console.error('Error updating todo:', err);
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

    formatDateForInput(dateString: string): string {
        const date = new Date(dateString);
        return date.toISOString().split('T')[0];
    }
}

