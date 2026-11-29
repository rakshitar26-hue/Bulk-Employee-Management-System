# Employee Management System

A full-stack Employee Management System built using **Java, Spring Boot, Spring Data JPA, MySQL, React.js and Vite**. This application provides an interface to manage employee records with bulk insertion, CRUD operations, search, department filtering and server-side pagination.

## Project Overview

The Employee Management System simplifies employee record management through a React frontend and Spring Boot REST API backend. Employee information is stored in a MySQL database.

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- RESTful APIs
- Maven

### Database
- MySQL

### Tools
- Eclipse / Spring Tool Suite
- Visual Studio Code
- Postman
- Git and GitHub

## Features

1. **Bulk Employee Insertion** – Add multiple employee records in a single request.
2. **View Employees** – Display employee records from the database.
3. **Search Employees** – Search employees using Employee ID or name.
4. **Department Filtering** – Filter employees based on department.
5. **Update Employee** – Modify existing employee information.
6. **Delete Employee** – Remove employee records.
7. **Server-Side Pagination** – Retrieve employee records page by page, with five records per page.
8. **Dashboard** – View employee and department summary information.
9. **Responsive UI** – Modern dashboard interface with React and CSS.

## Project Structure

```text
Bulk-Employee-Management-System/
│
├── bulk-employee-management/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/tcs/bulk_employee_management/
│   │   │   │       ├── controller/
│   │   │   │       ├── dto/
│   │   │   │       ├── entity/
│   │   │   │       ├── repository/
│   │   │   │       ├── service/
│   │   │   │       └── BulkEmployeeManagementApplication.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   └── pom.xml
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Installation and Setup

### Prerequisites

Install the following:
- JDK 17 or compatible project JDK
- Node.js and npm
- MySQL Server
- Eclipse or Spring Tool Suite
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/rakshitar26-hue/Bulk-Employee-Management-System.git
```

### 2. Database Setup

Create a MySQL database:

```sql
CREATE DATABASE employee_management;
```

Configure your database credentials using environment variables:

```text
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
```

The Spring Boot application uses these variables in `application.properties`.

### 3. Run the Backend

Open a terminal and navigate to:

```bash
cd bulk-employee-management/bulk-employee-management
```

Run:

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8082
```

### 4. Run the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## REST API Endpoints

Base URL: `http://localhost:8082/employees`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/employees` | Bulk insert employees |
| GET | `/employees` | Get all employees |
| GET | `/employees/{id}` | Get employee by ID |
| PUT | `/employees/{id}` | Update employee |
| DELETE | `/employees/{id}` | Delete employee |
| GET | `/employees/page?page=0&size=5` | Get paginated employees |

## Application Workflow

1. The user interacts with the React frontend.
2. Axios sends HTTP requests to the Spring Boot REST API.
3. The controller receives and processes the requests.
4. The service layer handles employee business logic.
5. Spring Data JPA communicates with MySQL.
6. The API returns responses to the React frontend.

## Future Enhancements

- Backend search and department filtering with pagination.
- Employee authentication and role-based access.
- Export employee records to Excel or PDF.
- Employee profile and department management.

## Author

**Rakshitha M**

GitHub: [rakshitar26-hue](https://github.com/rakshitar26-hue)

LinkedIn: [Rakshitha M](https://www.linkedin.com/in/rakshitha-m-970804313/)