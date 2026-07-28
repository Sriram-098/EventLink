# EventFlow

EventFlow is a full-stack event management application built with the MERN stack.

## Features
- Create and manage events
- Assign events to multiple profiles
- View events in different timezones
- Edit events and view event activity logs
- Clean purple-themed UI

## Tech Stack
- Frontend: React, CSS, Axios, Zustand, Day.js
- Backend: Node.js, Express, MongoDB, Mongoose

## Project Structure
- client/ - React frontend
- server/ - Express backend

## Setup

### 1. Install dependencies
```bash
cd client
npm install

cd ../server
npm install
```

### 2. Environment variables
Create a `.env` file in the server folder with:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### 3. Run locally
```bash
cd server
npm run dev
```

In another terminal:
```bash
cd client
npm start
```

## Deployment Notes
- Frontend can be deployed on Vercel or Netlify
- Backend can be deployed on Render or Railway
- Make sure to set the production MongoDB URI in the server environment variables

## License
This project is for educational/demo purposes.
