#!/bin/bash

# Navigate to the project directory
cd "$(dirname "$0")/.."

# Build the Docker image
docker build -t my-docker-project .

# Run tests
docker run --rm my-docker-project pytest src/tests/test_main.ext

# Optionally, you can add more commands here for additional setup or deployment tasks.