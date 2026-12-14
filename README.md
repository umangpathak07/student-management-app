Student Management System

A full-stack Student Management System built using React.js, Node.js, Express.js, and TiDB Cloud (MySQL-compatible database).

Live Demo

"Open Live Application" (https://umangpathak07.github.io/student-management-app/)

GitHub Repository

"View Source Code" (https://github.com/umangpathak07/student-management-app)

Features

- Student Registration
- View Student Records
- Edit Student Details
- Delete Student Records
- Search Students
- Form Validation
- Dashboard Statistics
- REST API Integration
- Online Database Connectivity
- Responsive User Interface

Technologies Used

Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Axios

Backend

- Node.js
- Express.js
- REST APIs

Database

- TiDB Cloud
- MySQL
- MySQL2

Deployment

- GitHub Pages (Frontend)
- Render (Backend)

Project Structure

student-management-app/
├── src/
│   ├── components/
│   ├── backend/
│   │   ├── routes/
│   │   ├── server.js
│   │   └── db.js
│   ├── api.js
│   ├── App.jsx
│   └── App.css
├── package.json
└── README.md

Installation

1. Clone the repository.
2. Open the project in VS Code.
3. Install frontend dependencies:

npm install

4. Install backend dependencies:

cd src/backend
npm install

5. Configure backend environment variables in a ".env" file using your own database credentials. Never upload database passwords to GitHub.

6. Start the backend:

node server.js

7. Open another terminal in the project root and start the frontend:

npm run dev

Author

Developed as a Student Management System project.
