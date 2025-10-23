import { TodoPriority } from './todo-priority.enum';
import { TodoStatus } from './todo-status.enum';

export interface Todo {
    id: string;
    title: string;
    description?: string;
    status: TodoStatus;
    priority: TodoPriority;
    dueDate?: string;
    createAt: string;
    lastModifiedDate?: string;
}

export interface ApiResponse<T> {
    totalCount: number | null;
    data: T;
    isSuccess: boolean;
    message: string;
}

export interface CreateTodoDto {
    title: string;
    description?: string;
    priority: TodoPriority;
    dueDate?: string;
}

export interface UpdateTodoDto {
    id?: string;
    title: string;
    description?: string;
    status: TodoStatus;
    priority: TodoPriority;
    dueDate?: string;
}

