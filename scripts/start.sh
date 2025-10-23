#!/bin/bash

# Navigate to the infra directory and start the Docker containers
cd infra
docker-compose up -d

# Wait for the services to be up and running
echo "Waiting for services to start..."
sleep 10

# Run database migrations
cd ../scripts
./migrate.sh

# Display logs from the backend service
docker-compose logs -f backend