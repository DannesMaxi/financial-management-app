# Financial Management Application Report

## Project Overview
The Financial Management Application is designed to help users manage their financial data, including transactions, user accounts, and financial reports. The application is structured into three main components: a backend service, a frontend interface, and a worker for background processing. The entire application is containerized using Docker, allowing for easy deployment and scalability.

## Technology Stack
- **Backend**: Node.js with Express
- **Frontend**: React
- **Database**: PostgreSQL
- **Worker**: Node.js for background tasks
- **Containerization**: Docker and Docker Compose
- **TypeScript**: For type safety in both backend and frontend

## Project Structure
The project is organized into several directories:
- `backend`: Contains the backend application code.
- `frontend`: Contains the frontend application code.
- `worker`: Contains the background worker code.
- `db`: Contains database initialization and seed scripts.
- `infra`: Contains Docker configuration files.
- `scripts`: Contains shell scripts for starting the application and running migrations.
- `docs`: Contains project documentation.

## Setup Instructions
1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd financial-management-app
   ```

2. **Build and Run the Application**
   Use Docker Compose to build and run the application:
   ```bash
   docker-compose up --build
   ```

3. **Access the Application**
   - The backend API will be available at `http://localhost:3000`.
   - The frontend application will be accessible at `http://localhost:3001`.

4. **Database Initialization**
   The database will be initialized automatically using the SQL scripts located in the `db/init` directory. The seed data will be populated from `db/docker-entrypoint-initdb.d/seeds.sql`.

## Docker Configuration
The application uses Docker Compose to manage multiple containers:
- **Backend Service**: Built from the `backend/Dockerfile`.
- **Frontend Service**: Built from the `frontend/Dockerfile`.
- **Worker Service**: Built from the `worker/Dockerfile`.
- **Database Service**: Uses the official PostgreSQL image.

### Docker Compose File
The `infra/docker-compose.yml` file defines the services, networks, and volumes required for the application. Each service is configured with environment variables and dependencies.

## Conclusion
The Financial Management Application provides a robust solution for managing financial data through a user-friendly interface. The use of Docker containers simplifies deployment and ensures that the application can be easily scaled and maintained. Future enhancements may include additional features such as user authentication, advanced reporting, and integration with third-party financial services.