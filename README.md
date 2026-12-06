
# Minipelit — Memory Game

A fullstack Memory Game developed as an individual
school project to practice fullstack development,
project management and Git workflows.

## Features

- Memory Game with 16 cards and 8 matching pairs
- Random card shuffling
- Attempts counter and game restart
- Score submission and persistent storage
- Top 10 leaderboard
- Automatic and manual leaderboard refresh
- Responsive design

The goal is to find all matching pairs in as few
attempts as possible.

## Technologies

**Frontend:** React, Vite, styled-components, Axios

**Backend:** Node.js, Express, Sequelize, PostgreSQL

**Project management:** Git, GitHub, GitHub Projects

## Installation

Requirements: Node.js, npm, PostgreSQL and Git.

### 1. Clone the repository

```bash
git clone https://github.com/yanlugovoy/minipelit.git
cd minipelit
```

### 2. Install dependencies

```bash
cd backend
npm ci
cd ../frontend
npm ci
```

### 3. Configure the database

Create a PostgreSQL database named `minipelit`.

Copy `backend/.env.example` to `backend/.env`
and configure your database credentials:

```env
DB_NAME=minipelit
DB_USER=postgres
DB_PASSWORD=YOUR_PASSWORD
DB_HOST=localhost
DB_PORT=5432
PORT=3001
```

The database table is created automatically
when the backend starts.

## Running the Application

Open two terminals in the project root.

**Backend:**

```bash
cd backend
npm run dev
```

**Frontend:**

```bash
cd frontend
npm run dev
```

Open http://localhost:5173 or the URL shown by Vite.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Server status |
| GET | /api/scores | Get top 10 scores |
| POST | /api/scores | Save a score |

Results are stored in PostgreSQL and ranked
by the lowest number of attempts.

## Testing

Backend:

```bash
cd backend
npm test
```

Frontend (from the project root):

```bash
cd frontend
npm run lint
npm run build
```

## Project Management

The project was developed using user stories,
task issues, separate branches and pull requests.

## AI Assistance

AI tools were used for planning, code examples,
troubleshooting and code review.
