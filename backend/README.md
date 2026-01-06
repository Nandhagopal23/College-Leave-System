# College Leave System - Backend

This is a Spring Boot application dealing with the backend logic of the College Leave System.

## Prerequisites

- Java 21 or higher
- Maven (or use the provided `mvnw` if available, otherwise install Maven)

## Running the Application

1. Open a terminal in the `backend` directory.
2. Run the following command:

```bash
mvn spring-boot:run
```

The application will start on **port 8080**.

### Database

The application uses **H2 InMemory Database**.
- Console: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:leavedb`
- User: `sa`
- Password: `password`

## API Endpoints

- `POST /api/auth/login`: Login (Student/Faculty)
- `POST /api/leaves`: Apply for leave
- `GET /api/leaves/user/{id}`: Get leaves for a user
- `GET /api/leaves`: Get all leaves (Faculty only)
- `PUT /api/leaves/{id}/status`: Approve/Reject leave
