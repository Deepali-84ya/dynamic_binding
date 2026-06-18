# Dynamic Website Using Backend and Database

This is a beginner-level dynamic website project using:

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- MongoDB
- REST APIs

## Project Description

This project collects student feedback from a frontend form, sends it to a backend API, stores it in a MongoDB database, and displays all stored feedback dynamically on the website.

## Features

- Responsive frontend form
- Backend server using Express.js
- REST API routes
- MongoDB database connection
- Save form data in database
- Display stored data dynamically
- Basic validation

## API Routes

### Check API

```http
GET /api/health
```

Response:

```json
{
  "status": "API is working"
}
```

### Add Feedback

```http
POST /api/feedback
```

Body:

```json
{
  "name": "Shashwat Sahu",
  "email": "student@example.com",
  "course": "Web Development",
  "message": "This project is working."
}
```

### Get All Feedback

```http
GET /api/feedback
```

## How to Run This Project

### Step 1: Install Node.js

Download and install Node.js from the official website.

### Step 2: Install MongoDB

Use MongoDB locally or create a free MongoDB Atlas database.

### Step 3: Open Project Folder

```bash
cd dynamic-website-backend-db
```

### Step 4: Install Packages

```bash
npm install
```

### Step 5: Create Environment File

Create a `.env` file and add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/student_feedback_db
```

For MongoDB Atlas, paste your Atlas connection URL in `MONGO_URI`.

### Step 6: Start Server

```bash
npm start
```

Open this URL in browser:

```text
http://localhost:5000
```

## Screenshots to Add in Submission

Add screenshots of:

1. Website frontend form
2. API working: `http://localhost:5000/api/health`
3. Data saved using form or Postman
4. MongoDB database showing stored data
5. Feedback displayed on frontend

## Deliverables Completed

- Backend source code
- API routes
- Database schema
- Frontend integrated with backend API
- Dynamic data display
