Secure User Profile Access Control System
Project Overview
This project is a Full Stack Secure User Profile Management System built as part of a placement / evaluation assignment. It demonstrates secure authentication, authorization, protected routes, and profile access using modern backend and frontend technologies.
Users can:
•	Register securely
•	Login using credentials
•	Receive JWT-based authentication
•	Access a protected profile endpoint
•	Logout securely
The application is deployed publicly so reviewers can access it anytime.
________________________________________
Technology Stack
Backend
•	Framework: FastAPI (Python)
•	Authentication: JWT (JSON Web Tokens)
•	ORM: SQLAlchemy
•	Database: SQLite (persistent)
•	Security: Password hashing with bcrypt
Frontend
•	Framework: React (Create React App)
•	Styling: Custom CSS (lux-style UI)
•	API Communication: Fetch API
•	Hosting: Netlify
Deployment
•	Backend Hosting: Render
•	Frontend Hosting: Netlify
•	Version Control: GitHub
________________________________________
Setup Instructions (Local+Deployed online)
1️⃣ Clone the Repository
git clone https://github.com/jatinverma2004/-Secure-User-Profile-Access-Control-System.git
cd secure-user-profile
________________________________________
2️⃣ Backend Setup
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
Backend runs at:
http://127.0.0.1:8000
________________________________________
3️⃣ Frontend Setup
cd frontend
npm install
npm start
Frontend runs at:
http://localhost:3000
________________________________________
 API Documentation
🔹 Register User
POST /register
{
  "name": "John Doe",
  "email": "john@test.com",
  "password": "password123",
  "aadhaar": "123456789012"
}
________________________________________
🔹 Login User
POST /login
{
  "email": "john@test.com",
  "password": "password123"
}
Response:
{
  "access_token": "<JWT_TOKEN>",
  "token_type": "bearer"
}
________________________________________
🔹 Get Profile (Protected)
GET /profile
Headers:
Authorization: Bearer <JWT_TOKEN>
Response:
{
  "name": "John Doe",
  "email": "john@test.com",
  "aadhaar": "123456789012",
  "created_at": "2025-01-01T10:00:00"
}
________________________________________
 Database Schema
User Table
Field	Type	Description
id	Integer	Primary Key
name	String	User name
email	String	Unique email
password_hash	String	Hashed password
aadhaar	String	Government ID
created_at	DateTime	Account creation time
________________________________________
 AI Tool Usage Log 
AI Tools Used
•	ChatGPT was used extensively during development.
AI-Assisted Tasks
•	Generated FastAPI authentication boilerplate
•	Helped design JWT authentication flow
•	Assisted in React component structuring
•	Debugged CORS, deployment, and CI build issues
•	Helped refactor frontend UI for professional look
•	Assisted in resolving Netlify and Render deployment errors
•	Generated documentation structure
Effectiveness Score
Score: (4/5)
Justification:
AI tools significantly reduced development time by generating boilerplate code and assisting in debugging deployment issues. Manual effort was still required for integration, deployment, and UI refinement.
________________________________________
 Live Deployment Links
•	Frontend (Netlify): https://secure-portal-new.netlify.app
•	Backend (Render): https://secure-user-profile-access-control-system.onrender.com
•	GitHub Repository: https://github.com/jatinverma2004/-Secure-User-Profile-Access-Control-System
________________________________________
Final Notes
•	Backend uses JWT-based authorization
•	Frontend securely stores token in localStorage
•	All protected routes require authentication
•	Project follows assignment guidelines strictly
________________________________________
© 2025 SecurePortal. All rights reserved.


