# Laravel React Demo - Student Management System

This is a comprehensive Laravel-React integration demo that showcases a Student Management System with three main entities: Students, Faculties, and admins.

## Features

- **Full-stack Laravel-React integration**
- **RESTful API endpoints** for all entities
- **Modern React components** with Bootstrap styling
- **CRUD operations** (Create, Read, Update, Delete)
- **Responsive design** with tabbed interface
- **Real-time data updates** without page refresh

## Project Structure

### Backend (Laravel)
- **API Controllers**: `app/Http/Controllers/Api/`
  - `StudentController.php` - Handles student operations
  - `FacultyController.php` - Handles faculty operations  
  - `AdminController.php` - Handles admin operations
- **Models**: `app/Models/`
  - `student.php` - Student model
  - `faculty.php` - Faculty model
  - `Admin.php` - Admin model
- **API Routes**: `routes/api.php` - RESTful API endpoints
- **Web Routes**: `routes/web.php` - Serves React app

### Frontend (React)
- **Main App**: `resources/js/components/App.js` - Main application component
- **List Components**: 
  - `StudentList.js` - Displays students in table format
  - `FacultyList.js` - Displays faculties in table format
  - `AdminList.js` - Displays Admins in table format
- **Form Components**:
  - `AddStudentForm.js` - Form to add new students
  - `AddFacultyForm.js` - Form to add new faculties
  - `AddAdminForm.js` - Form to add new admins

## Installation & Setup

1. **Install PHP dependencies**:
   ```bash
   composer install
   ```

2. **Install Node.js dependencies**:
   ```bash
   npm install
   ```

3. **Environment setup**:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Database setup**:
   ```bash
   php artisan migrate
   ```

5. **Build assets**:
   ```bash
   npm run dev
   # or for production
   npm run production
   ```

6. **Start the development server**:
   ```bash
   php artisan serve
   ```

## API Endpoints

### Students
- `GET /api/v1/students` - Get all students
- `GET /api/v1/students/{id}` - Get specific student
- `POST /api/v1/students` - Create new student
- `PUT /api/v1/students/{id}` - Update student
- `DELETE /api/v1/students/{id}` - Delete student

### Faculties
- `GET /api/v1/faculties` - Get all faculties
- `GET /api/v1/faculties/{id}` - Get specific faculty
- `POST /api/v1/faculties` - Create new faculty
- `PUT /api/v1/faculties/{id}` - Update faculty
- `DELETE /api/v1/faculties/{id}` - Delete faculty

### admins
- `GET /api/v1/adminss` - Get all adminss
- `GET /api/v1/adminss/{id}` - Get specific admins
- `POST /api/v1/adminss` - Create new admin
- `PUT /api/v1/admins/{id}` - Update admin
- `DELETE /api/v1/admins/{id}` - Delete admin

## Usage

1. **Access the application**: Navigate to `http://localhost:8000`
2. **Navigate between tabs**: Use the Students, Faculties, and admins tabs
3. **Add new records**: Use the forms on the right side of each tab
4. **View records**: All records are displayed in responsive tables
5. **Delete records**: Click the "Delete" button for any record (with confirmation)

## Technologies Used

### Backend
- **Laravel 8** - PHP framework
- **MySQL** - Database
- **Laravel Sanctum** - API authentication (configured but not used in demo)

### Frontend
- **React 17** - JavaScript library
- **Bootstrap 5** - CSS framework
- **Axios** - HTTP client
- **Laravel Mix** - Asset compilation

## Development

### Building Assets
```bash
# Development build with watch
npm run watch

# Production build
npm run production
```

### Code Structure
- All React components are in `resources/js/components/`
- API controllers follow Laravel conventions
- Database migrations are in `database/migrations/`
- Models use Eloquent ORM

## Features Demonstrated

1. **Laravel-React Integration**: Seamless communication between backend and frontend
2. **RESTful API Design**: Clean, consistent API endpoints
3. **Component-based Architecture**: Reusable React components
4. **Responsive Design**: Mobile-friendly interface
5. **Real-time Updates**: Data refreshes without page reload
6. **Form Validation**: Client and server-side validation
7. **Error Handling**: Proper error handling and user feedback

This demo serves as a foundation for building more complex Laravel-React applications with proper separation of concerns and modern development practices.
