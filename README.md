# CareerTrack – Job Application Tracker

A full-stack MERN application to track job applications, interview stages, offers and rejections in one place. Built as part of the Frigga Cloud – Software Developer Intern Technical Assessment.

Problem: Job seekers lose track of where they applied, what stage they are in, and follow-ups. CareerTrack solves it with a simple dashboard, search, filters and stats.

## Features
- Add a job application: Company, Role, Location, Job Type, Status, Applied Date, Job Link, Notes
- Update status: Applied / Interview / Offer / Rejected
- Delete application
- Search by company / role
- Filter by status
- Dashboard stats: Total, Interviews, Offers, Rejected
- Validation + error handling on frontend and backend
- Data persists in MongoDB Atlas

## Technologies Used
- Frontend: React.js (Vite), CSS
- Backend: Node.js, Express.js
- Database: MongoDB Atlas + Mongoose
- Tools: VS Code, Code0 AI Extension, Git, GitHub, Postman / Browser testing

## Application Architecture
Careertrack/
|-------client/ -React fronted(Vite)
|-------backend/ -Express backend -server.js,models/job.js,routes/jobs.js
|__README.md

Flow: React (fetch) -> Express REST API (/api/jobs) -> Mongoose -> MongoDB Atlas

API Endpoints:
- GET /api/jobs - list all jobs
- POST /api/jobs - create job
- PUT /api/jobs/:id - update job / status
- DELETE /api/jobs/:id - delete job
- GET /api/health - server health check

## Setup and Installation

Prerequisites: Node.js (v18+), MongoDB Atlas account, Git

1. Clone:
git clone <your-repo-url>
cd CareerTrack

2. Backend:
cd backend
npm install
Create backend/.env file with:
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string

3. Frontend:
cd ../client
npm install

## How to Run

Terminal 1 - Backend:
cd backend
npm start

Terminal 2 - Frontend:
cd client
npm run dev

## Testing & Debugging
- Tested Add Job - appears in UI + saved in MongoDB Atlas
- Tested Status update and Delete - UI and DB both update
- Tested GET /api/jobs in browser / Postman
- Fixed bugs: MongoDB IP whitelist (Atlas Network Access), server.js crash due to wrong import, Git not installed on Windows
- Known limitation: No login / auth yet, single-user tracker. Edit job is via status update only.

## AI Development Experience - Code0

I used the Code0 VS Code Extension as required. I did not blindly copy - I verified every output.

1. Job Model (Mongoose) - Code0 suggested schema with enums + required validation - I checked enum values, required fields, types in Job.js manually - Working Job model with validation
2. CRUD API Routes - Code0 generated Express routes + controller structure - I tested GET/POST/PUT/DELETE in browser/Postman, checked status codes - All 5 APIs working
3. Frontend Dashboard - Code0 suggested App.jsx structure, fetch + state handling - I checked fetch URL, state update after Add/Delete, tested UI manually - Dashboard shows live data from DB
4. Debugging server.js - Code0 suggested fix for crash / module error - I re-ran server, checked terminal + /api/health, checked MongoDB connected log - Server runs on port 5000
5. Refactoring / Cleanup - Code0 suggested cleaner component + error handling - I reviewed code, tested error case (empty company) shows validation - Cleaner code + better error messages

## Screenshots
![Dashboard](dashboard.png)
![Add Job Form](dashboard.png)
![MongoDB Atlas](mongodb.png)
