# Todo Management Application - Angular Frontend

A modern Angular-based todo management application with full CRUD operations, built using Angular 17 with standalone components and reactive forms.

## 📋 Table of Contents
- [Setup Requirements](#setup-requirements)
- [How to Run the Project](#how-to-run-the-project)
- [What Was Completed](#what-was-completed)
- [Challenges Faced](#challenges-faced)
- [Project Structure](#project-structure)
- [Features](#features)

## 🔧 Setup Requirements

### Prerequisites
Before running this project, ensure you have the following installed:

- **Node.js**: Version 18 or higher ([Download here](https://nodejs.org/))
- **npm**: Comes with Node.js (or use yarn as an alternative)
- **Angular CLI**: Version 17.x (will be installed with dependencies)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ECommerceFrontEnd
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure the API endpoint**
   
   Update the backend API URL in `src/environments/environment.ts`:
   ```typescript
   export const environment = {
     production: false,
     apiUrl: "http://localhost:5000/api" // Update with your backend URL
   };
   ```

## 🚀 How to Run the Project

### Development Server

1. **Start the development server:**
   ```bash
   npm start
   ```
   
2. **Open your browser and navigate to:**
   ```
   http://localhost:4200/
   ```

The application will automatically reload when you make changes to the source files.

### Production Build

To build the project for production:
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Additional Commands

- **Watch mode for development:**
  ```bash
  npm run watch
  ```

- **Run tests:**
  ```bash
  npm test
  ```

## ✅ What Was Completed

### Core Features Implemented

1. **Todo List Component**
   - Display all todos in a responsive card-based layout
   - Filter todos by status (All, Pending, In Progress, Completed)
   - Sort todos by priority, due date, or creation date
   - Search functionality to find todos by title or description
   - Visual indicators for priority levels (Low, Medium, High, Critical)
   - Status badges with color coding
   - Quick action buttons for viewing, editing, and deleting todos

2. **Todo Create Component**
   - Reactive form with comprehensive validation
   - Input fields for title, description, priority, status, and due date
   - Real-time form validation feedback
   - Success/error notifications using toast messages
   - Auto-navigation back to list after successful creation

3. **Todo Edit Component**
   - Load existing todo data into the form
   - Same validation rules as create component
   - Update functionality with backend integration
   - Handle loading states and errors gracefully

4. **Todo Details Component**
   - Comprehensive view of a single todo item
   - Display all todo properties in a clean, organized layout
   - Priority and status badges
   - Formatted dates (due date and timestamps)
   - Navigation options to edit or return to list
   - Delete functionality with confirmation

5. **Todo Service**
   - Centralized API communication using HttpClient
   - RESTful endpoints for all CRUD operations:
     - GET `/todos` - Fetch all todos
     - GET `/todos/:id` - Fetch single todo
     - POST `/todos` - Create new todo
     - PUT `/todos/:id` - Update existing todo
     - DELETE `/todos/:id` - Delete todo
   - Error handling and response type definitions

6. **Data Models & Enums**
   - `Todo` model with proper TypeScript interfaces
   - `TodoStatus` enum (Pending, InProgress, Completed)
   - `TodoPriority` enum (Low, Medium, High, Critical)
   - Type-safe data structures throughout the application

7. **Routing**
   - Standalone routing configuration
   - Route guards and lazy loading ready
   - Clean URL structure:
     - `/todos` - List view
     - `/todos/create` - Create new todo
     - `/todos/:id` - View details
     - `/todos/edit/:id` - Edit existing todo

8. **UI/UX Design**
   - Modern, responsive design with CSS Grid and Flexbox
   - Color-coded priority system (green, yellow, orange, red)
   - Status badges with meaningful colors
   - Hover effects and smooth transitions
   - Mobile-friendly layout
   - Professional typography and spacing
   - Consistent design language across all components

9. **Form Handling**
   - Reactive Forms with FormBuilder
   - Custom validators for required fields and date validation
   - Real-time validation feedback
   - Error message display
   - Form reset functionality

## 🧗 Challenges Faced

### 1. **Angular 17 Standalone Components**
   - **Challenge:** Angular 17 introduced standalone components as the default, requiring a shift from NgModule-based architecture.
   - **Solution:** Embraced the standalone component approach, importing required modules directly in component decorators, which actually simplified the codebase.

### 2. **TypeScript Strict Mode**
   - **Challenge:** Dealing with strict null checks and type safety, especially when handling API responses and form data.
   - **Solution:** Implemented proper type definitions, optional chaining (`?.`), and null coalescing operators to handle undefined values safely.

### 3. **Date Handling**
   - **Challenge:** Managing date formats between the frontend (Date objects) and backend (ISO strings), especially for the due date field.
   - **Solution:** Used TypeScript's type system to ensure proper conversion and the Angular DatePipe for formatting display values.

### 4. **Reactive Forms Validation**
   - **Challenge:** Implementing comprehensive validation that provides good user feedback without being intrusive.
   - **Solution:** Created a validation strategy that shows errors only after the user interacts with a field, using Angular's built-in validators and custom validation logic.

### 5. **State Management**
   - **Challenge:** Keeping the todo list in sync after create, update, or delete operations without a full page reload.
   - **Solution:** Implemented reactive patterns using RxJS observables in the service layer, ensuring components automatically update when data changes.

### 6. **CSS Styling and Responsiveness**
   - **Challenge:** Creating a consistent, modern UI that works across different screen sizes without using a UI framework like Material or Bootstrap.
   - **Solution:** Built a custom CSS design system with CSS variables for colors, consistent spacing units, and responsive breakpoints using CSS Grid and media queries.

### 7. **Error Handling**
   - **Challenge:** Gracefully handling HTTP errors and providing meaningful feedback to users.
   - **Solution:** Implemented centralized error handling in the service layer with user-friendly error messages and fallback UI states.

### 8. **Routing with Parameters**
   - **Challenge:** Handling route parameters for edit and detail views while maintaining type safety.
   - **Solution:** Used Angular's ActivatedRoute with proper type assertions and error handling for invalid or missing IDs.

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── todo-list/          # Main list view with filters and sorting
│   │   ├── todo-create/        # Form to create new todos
│   │   ├── todo-edit/          # Form to edit existing todos
│   │   └── todo-details/       # Detailed view of a single todo
│   ├── models/
│   │   ├── todo.model.ts       # Todo interface definition
│   │   ├── todo-status.enum.ts # Status enum (Pending, InProgress, Completed)
│   │   └── todo-priority.enum.ts # Priority enum (Low, Medium, High, Critical)
│   ├── services/
│   │   └── todo.service.ts     # HTTP service for API communication
│   ├── app.component.ts        # Root component
│   ├── app.component.html      # Main template with router outlet
│   └── app.routes.ts           # Routing configuration
├── environments/
│   ├── environment.ts          # Development environment config
│   └── environment.prod.ts     # Production environment config
├── assets/                     # Static assets
├── styles.css                  # Global styles
└── index.html                  # Main HTML file
```

## 🎨 Features

- ✅ **Full CRUD Operations** - Create, Read, Update, Delete todos
- ✅ **Advanced Filtering** - Filter by status (All, Pending, In Progress, Completed)
- ✅ **Multiple Sorting Options** - Sort by priority, due date, or creation date
- ✅ **Search Functionality** - Find todos by title or description
- ✅ **Priority Levels** - Four priority levels with visual indicators
- ✅ **Status Management** - Track todo progress through different states
- ✅ **Due Date Tracking** - Set and display due dates for todos
- ✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- ✅ **Form Validation** - Comprehensive validation with user-friendly error messages
- ✅ **Modern UI** - Clean, professional interface with smooth animations

## 🛠️ Technologies Used

- **Angular 17** - Frontend framework with standalone components
- **TypeScript 5.2** - Type-safe JavaScript
- **RxJS 7.8** - Reactive programming library
- **Angular Router** - Client-side routing
- **Angular Forms** - Reactive forms with validation
- **CSS3** - Modern styling with Grid and Flexbox

## 📝 Notes

- This project uses standalone components (Angular 17+), so there are no NgModule files.
- The application expects a backend API running on `http://localhost:5000/api` by default.
- All API endpoints follow RESTful conventions.
- The application uses reactive forms for better control and validation.

---

**Built with ❤️ using Angular 17**
