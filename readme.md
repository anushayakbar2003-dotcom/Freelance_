 FreelanceHub (Full Stack Web Application)
Project Description
FreelanceHub is a full-stack web application inspired by freelance platforms like Fiverr and Upwork. It allows users to browse services (gigs), view service details, and perform actions such as saving and hiring services. The project demonstrates client-server architecture using HTML, CSS, JavaScript on the frontend and Node.js with Express.js on the backend.

The frontend communicates with the backend using RESTful APIs to dynamically fetch and update data. All data is stored in memory on the server for simplicity.
Features
Frontend Features
- Home page with basic introduction
- Services listing page (dynamic data from backend)
- Service detail modal view
- User dashboard for saved and hired services
- Search services by name
- Filter services by:
  - Category
  - Price range
  - Rating
- Sort services by:
  - Price
  - Rating
- Save service functionality (API-based)
- Hire service functionality (API-based)
- Responsive design (mobile-first)
- Clean UI with Flexbox and CSS Grid
- Hover effects and transitions
Backend Features
- Built using Node.js and Express.js
- RESTful API structure
- In-memory data storage
- Error handling with proper status codes
- CORS enabled for frontend communication
  API Endpoints
 Services APIs
- **GET /api/services**
  - Get all available services

- **GET /api/services/:id**
  - Get single service by ID
 Save & Hire APIs
- **POST /api/save**
  - Save a service to user dashboard

- **POST /api/hire**
  - Hire a service
 Dashboard APIs
- **GET /api/saved**
  - Get all saved services

- **GET /api/hired**
  - Get all hired services
 Setup Instructions
 1. Clone the project
cd FreelanceHub
 2. Install backend dependencies

npm install
3. Run the backend server

node backend/server.js

Server will start at:

http://localhost:5000
 4. Run frontend
Simply open:

client/index.html

