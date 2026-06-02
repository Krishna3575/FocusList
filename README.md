# FocusList — Full-Stack Task Management

## Overview
FocusList is a secure, full-stack task management application designed to help users track their daily objectives. It features a responsive React frontend paired with a robust Spring Boot backend, utilizing Spring Security to protect user data and endpoints. 

Currently operating with a single-tenant architecture for demonstration, the platform is structured to scale into a multi-user environment in future iterations.

## Tech Stack
- **Frontend**: React.js, Bootstrap, Axios, Formik
- **Backend**: Java 17, Spring Boot (3.0.0 M4), Spring Security
- **Database**: H2 In-Memory Database
- **Build Tools**: Maven, npm

## Key Features
- **Full CRUD Functionality**: Create, Read, Update, and Delete tasks seamlessly.
- **Secure Endpoints**: Backend API routes are protected via Spring Security.
- **In-Memory Storage**: Utilizes an H2 database for lightweight, zero-configuration local development.
- **RESTful API**: Clean separation of concerns between the frontend client and backend services.

## Demo Credentials
To interact with the secure backend locally, use the following pre-configured test credentials:
- **Username**: `Krishna`
- **Password**: `dummy`

## Quick Start Guide

### Prerequisites
- Java 17
- Node.js
- Maven

### 1. Running the Backend
The backend runs on an embedded Tomcat server and utilizes an H2 in-memory database, meaning no external database setup is required.

```bash
cd backend
./mvnw spring-boot:run
```

The backend API will be available at http://localhost:8080

### 2. Running the Frontend
Open a new terminal window to start the React development server.

```bash
cd frontend
npm install
npm start
```

The frontend application will be available at http://localhost:3000

## Future Roadmap
- [ ] **UI/UX Modernization**: Enhance the frontend styling by transitioning from basic layouts to a highly polished, interactive user interface featuring modern component libraries and intuitive user experience flows.
- [ ] **Database Persistence**: Migrate from the volatile H2 in-memory database to a production-ready relational database like PostgreSQL or MySQL to ensure data persistence.
- [ ] **Dynamic Multi-Tenancy**: Expand the current single-user architecture to support multi-user registration, enabling secure account creation and completely isolated user task environments.
- [ ] **Centralized State Management**: Integrate a global state management solution (such as Redux Toolkit or the React Context API) to optimize component re-renders and manage application state efficiently as the UI scales.

