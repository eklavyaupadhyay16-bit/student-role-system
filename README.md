# Student Role Management System

React (Vite) -> REST API (Express) -> MySQL

## Requirements
Node.js 22.12 or newer, and MySQL Server.

## 1. Database
Open `database/schema.sql` in MySQL Workbench and run it, or from a terminal:

    mysql -u root -p -e "source database/schema.sql"

## 2. Server (terminal 1)
    cd server
    npm install
    copy .env.example .env      (Mac/Linux: cp .env.example .env)

Put your MySQL password in `.env`, then run `npm start`.

## 3. UI (terminal 2)
    cd client
    npm install
    npm run dev

Open http://localhost:5173

## API
| Method | URL | Purpose |
|---|---|---|
| GET | /api/roles | List roles |
| GET | /api/students | List students with role |
| POST | /api/students | Add a student |
| PUT | /api/students/:id | Edit a student or change role |
| DELETE | /api/students/:id | Delete a student |
