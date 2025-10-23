# Financial Management Application

## Overview
The Financial Management Application is a multi-tier application designed to help users manage their financial data effectively. It consists of a backend service built with Node.js and Express, a frontend application developed using React, and a worker service for background processing tasks. The application is containerized using Docker, allowing for easy deployment and scalability.

## Project Structure
The project is organized into several directories, each serving a specific purpose:

- **backend**: Contains the backend application code, including routes, controllers, services, and models.
- **frontend**: Contains the frontend application code, including components and pages.
- **worker**: Contains the background worker logic for processing tasks.
- **db**: Contains database initialization and seeding scripts.
- **migrations**: Contains documentation related to database migrations.
- **infra**: Contains Docker configuration files for multi-container deployment.
- **scripts**: Contains shell scripts for starting the application and running migrations.
- **docs**: Contains project documentation.

## Getting Started

### Prerequisites
- Docker
- Docker Compose

### Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   cd financial-management-app
   ```

2. Build and start the application using Docker Compose:
   ```
   docker-compose up --build
   ```

3. Access the application:
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:5000/api`

### Environment Variables
Copy the example environment variable files and customize them as needed:
```
cp backend/.env.example backend/.env
cp infra/.env.example infra/.env
```

### Running Migrations
To run database migrations, execute the following script:
```
./scripts/migrate.sh
```

### Stopping the Application
To stop the application, use:
```
docker-compose down
```

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.

## Acknowledgments
- Node.js
- Express
- React
- Docker
- TypeScript

## Contact
For any inquiries, please reach out to [your-email@example.com].