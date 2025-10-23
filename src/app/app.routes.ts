import { Routes } from '@angular/router';
import { TodoCreateComponent } from './components/todo-create/todo-create.component';
import { TodoDetailsComponent } from './components/todo-details/todo-details.component';
import { TodoEditComponent } from './components/todo-edit/todo-edit.component';
import { TodoListComponent } from './components/todo-list/todo-list.component';

export const routes: Routes = [
    { path: '', redirectTo: '/todos', pathMatch: 'full' },
    { path: 'todos', component: TodoListComponent },
    { path: 'todos/create', component: TodoCreateComponent },
    { path: 'todos/edit/:id', component: TodoEditComponent },
    { path: 'todos/:id', component: TodoDetailsComponent },
    { path: '**', redirectTo: '/todos' }
];

