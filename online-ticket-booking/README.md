# Online Ticket Booking Application

## Overview
The Online Ticket Booking application is a web-based platform that allows users to book tickets for various events. This project is built using Node.js and Express, and it is containerized using Docker for easy deployment and scalability.

## Project Structure
```
online-ticket-booking
├── src
│   ├── app.js
│   ├── server.js
│   ├── controllers
│   │   └── ticketController.js
│   ├── routes
│   │   └── index.js
│   ├── services
│   │   └── ticketService.js
│   ├── models
│   │   └── ticketModel.js
│   ├── middleware
│   │   └── errorHandler.js
│   └── config
│       └── index.js
├── tests
│   └── ticket.test.js
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── .env
├── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Docker
- Docker Compose

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd online-ticket-booking
   ```

2. Build the Docker image:
   ```
   docker-compose build
   ```

3. Start the application:
   ```
   docker-compose up
   ```

### Usage
- The application will be available at `http://localhost:3000`.
- You can use the API endpoints to create, retrieve, and delete tickets.

### Running Tests
To run the tests, use the following command:
```
docker-compose run app npm test
```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.